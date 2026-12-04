import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as OpenGLES from 'OpenGLES';
import * as SceneKit from 'SceneKit';

/**
 * A renderer for displaying a SceneKit scene in an existing Metal workflow or OpenGL context.
 */
export class SCNRenderer extends ObjectiveC.NSObject{
    /**
     * Creates a renderer with the specified OpenGL context.
     * @paramLabel context
     * @paramLabel options
     */
    constructor(context: OpenGLES.EAGLContext, options: );
    /**
     * Creates a renderer with the specified OpenGL context.
     * @paramLabel device
     * @paramLabel options
     */
    constructor(device: Metal.MTLDevice, options: );
    /**
     * The scene to be rendered.
     */
    scene: SceneKit.SCNScene
    /**
     * Renders the scene’s contents at the specified system time in the renderer’s OpenGL context.
     * @paramLabel atTime
     * @paramLabel viewport
     * @paramLabel commandBuffer
     * @paramLabel passDescriptor
     */
    render(atTime: Swift.Double, viewport: CoreFoundation.CGRect, commandBuffer: Metal.MTLCommandBuffer, passDescriptor: Metal.MTLRenderPassDescriptor): void;
    /**
     * Renders the scene’s contents at the specified system time in the renderer’s OpenGL context.
     * @paramLabel atTime
     */
    render(atTime: Swift.Double): void;
    /**
     * @paramLabel atTime
     */
    update(atTime: Swift.Double): void;
    /**
     * Renders the scene’s contents at the specified system time in the renderer’s OpenGL context.
     * @paramLabel withViewport
     * @paramLabel commandBuffer
     * @paramLabel passDescriptor
     */
    render(withViewport: CoreFoundation.CGRect, commandBuffer: Metal.MTLCommandBuffer, passDescriptor: Metal.MTLRenderPassDescriptor): void;
    /**
     * The timestamp for the next frame to be rendered.
     */
    nextFrameTime: Swift.Double
    /**
     * Creates an image by drawing the renderer’s content at the specified system time.
     * @paramLabel atTime
     * @paramLabel with
     * @paramLabel antialiasingMode
     */
    snapshot(atTime: Swift.Double, _with: CoreFoundation.CGSize, antialiasingMode: SceneKit.SCNAntialiasingMode): UIKit.UIImage;
    /**
     * @paramLabel _
     * @paramLabel atTime
     */
    updateProbes(param1: SceneKit.SCNNode[], atTime: Swift.Double): void;
    /**
     * Creates a renderer with the specified OpenGL context.
     */
    constructor();
    /**
     * Renders the scene’s contents at the specified system time in the renderer’s OpenGL context.
     */
    render(): void;
}