import * as ObjectiveC from 'ObjectiveC';
import * as IOSurface from 'IOSurface';
import * as Swift from 'Swift';
import * as OpenGLES from 'OpenGLES';

/**
 * An 
 object manages an OpenGL ES 
—the state information, commands, and resources needed to draw using OpenGL ES. To execute OpenGL ES commands, you need a current rendering context.
 */
export class EAGLContext extends ObjectiveC.NSObject{
    /**
     * Initializes and returns a newly allocated rendering context with the specified version of OpenGL ES rendering API and the specified sharegroup.
     * @paramLabel api
     */
    constructor(api: OpenGLES.EAGLRenderingAPI);
    /**
     * Initializes and returns a newly allocated rendering context with the specified version of OpenGL ES rendering API and the specified sharegroup.
     * @paramLabel api
     * @paramLabel sharegroup
     */
    constructor(api: OpenGLES.EAGLRenderingAPI, sharegroup: OpenGLES.EAGLSharegroup);
    /**
     * Makes the specified context the current rendering context for the calling thread.
     * @paramLabel _
     */
    static setCurrent(param1: OpenGLES.EAGLContext): Swift.Bool;
    /**
     * Returns the current rendering context for the calling thread.
     */
    static current(): OpenGLES.EAGLContext;
    /**
     * The OpenGL ES rendering API version supported by the context. (read-only)
     */
    api: OpenGLES.EAGLRenderingAPI
    /**
     * The context’s sharegroup object. (read-only)
     */
    sharegroup: OpenGLES.EAGLSharegroup
    /**
     * A label describing the context for use in debugging.
     */
    debugLabel: Swift.String
    /**
     * A Boolean value that determines whether OpenGL ES defers work to another thread.
     */
    isMultiThreaded: Swift.Bool
    /**
     * Binds a drawable object’s storage to an OpenGL ES renderbuffer object.
     * @paramLabel _
     * @paramLabel from
     */
    renderbufferStorage(param1: Swift.Int, from: OpenGLES.EAGLDrawable): Swift.Bool;
    /**
     * Displays a renderbuffer’s contents on screen.
     * @paramLabel _
     */
    presentRenderbuffer(param1: Swift.Int): Swift.Bool;
    /**
     * Displays a renderbuffer’s contents on screen.
     * @paramLabel _
     * @paramLabel atTime
     */
    presentRenderbuffer(param1: Swift.Int, atTime: Swift.Double): Swift.Bool;
    /**
     * Displays a renderbuffer’s contents on screen.
     * @paramLabel _
     * @paramLabel afterMinimumDuration
     */
    presentRenderbuffer(param1: Swift.Int, afterMinimumDuration: Swift.Double): Swift.Bool;
    /**
     * @paramLabel _
     * @paramLabel target
     * @paramLabel internalFormat
     * @paramLabel width
     * @paramLabel height
     * @paramLabel format
     * @paramLabel type
     * @paramLabel plane
     */
    texImageIOSurface(param1: IOSurface.IOSurfaceRef, target: Swift.Int, internalFormat: Swift.Int, width: Swift.UInt32, height: Swift.UInt32, format: Swift.Int, type: Swift.Int, plane: Swift.UInt32): Swift.Bool;
}