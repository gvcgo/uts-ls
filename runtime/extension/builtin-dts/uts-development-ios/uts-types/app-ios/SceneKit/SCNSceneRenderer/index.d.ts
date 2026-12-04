import * as Metal from 'Metal';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

/**
 * Methods and properties common to the 
, 
, and 
 classes.
 */
export interface SCNSceneRenderer<SCNSceneRenderer> extends NSObjectProtocol{
    /**
     * The scene to be displayed.
     */
    scene: SceneKit.SCNScene
    /**
     * The current scene time.
     */
    sceneTime: Swift.Double
    /**
     * A delegate object that receives messages about SceneKit’s rendering process.
     */
    delegate: SceneKit.SCNSceneRendererDelegate
    /**
     * Searches the renderer’s scene for objects corresponding to a point in the rendered image.
     * @paramLabel _
     * @paramLabel options
     */
    hitTest<SCNSceneRenderer>(param1: CoreFoundation.CGPoint, options: ): SceneKit.SCNHitTestResult[];
    /**
     * Returns a Boolean value indicating whether a node might be visible from a specified point of view.
     * @paramLabel _
     * @paramLabel insideFrustumOf
     */
    isNode<SCNSceneRenderer>(param1: SceneKit.SCNNode, insideFrustumOf: SceneKit.SCNNode): Swift.Bool;
    /**
     * Returns all nodes that might be visible from a specified point of view.
     * @paramLabel of
     */
    nodesInsideFrustum<SCNSceneRenderer>(of: SceneKit.SCNNode): SceneKit.SCNNode[];
    /**
     * Projects a point from the 3D world coordinate system of the scene to the 2D pixel coordinate system of the renderer.
     * @paramLabel _
     */
    projectPoint<SCNSceneRenderer>(param1: SceneKit.SCNVector3): SceneKit.SCNVector3;
    /**
     * Unprojects a point from the 2D pixel coordinate system of the renderer to the 3D world coordinate system of the scene.
     * @paramLabel _
     */
    unprojectPoint<SCNSceneRenderer>(param1: SceneKit.SCNVector3): SceneKit.SCNVector3;
    /**
     * A Boolean value that determines whether the scene is playing.
     */
    isPlaying: Swift.Bool
    /**
     * A Boolean value that determines whether SceneKit restarts the scene time after all animations in the scene have played.
     */
    loops: Swift.Bool
    /**
     * The node from which the scene’s contents are viewed for rendering.
     */
    pointOfView: SceneKit.SCNNode
    /**
     * A Boolean value that determines whether SceneKit automatically adds lights to a scene.
     */
    autoenablesDefaultLighting: Swift.Bool
    /**
     * A Boolean value that determines whether SceneKit applies jittering to reduce aliasing artifacts.
     */
    isJitteringEnabled: Swift.Bool
    isTemporalAntialiasingEnabled: Swift.Bool
    /**
     * Prepares the specified SceneKit objects for rendering, using a background thread.
     * @paramLabel _
     * @paramLabel shouldAbortBlock
     */
    prepare<SCNSceneRenderer>(param1: any, shouldAbortBlock: (param0: void)=> Swift.Bool): Swift.Bool;
    /**
     * Prepares the specified SceneKit objects for rendering, using a background thread.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    prepare<SCNSceneRenderer>(param1: any[], completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Prepares the specified SceneKit objects for rendering, using a background thread.
     * @paramLabel _
     */
    prepare<SCNSceneRenderer>(param1: any[]): Swift.Bool;
    /**
     * A Boolean value that determines whether SceneKit displays rendering performance statistics in an accessory view.
     */
    showsStatistics: Swift.Bool
    /**
     * Options for drawing overlay content in a scene that can aid debugging.
     */
    debugOptions: SceneKit.SCNDebugOptions
    /**
     * The graphics technology SceneKit uses to render the scene.
     */
    renderingAPI: SceneKit.SCNRenderingAPI
    /**
     * The OpenGL rendering context that SceneKit uses for rendering the scene.
     */
    context: Swift.UnsafeMutableRawPointer
    /**
     * The Metal render command encoder in use for the current SceneKit rendering pass.
     */
    currentRenderCommandEncoder: Metal.MTLRenderCommandEncoder
    currentRenderPassDescriptor: Metal.MTLRenderPassDescriptor
    /**
     * The Metal device this renderer uses for rendering.
     */
    device: Metal.MTLDevice
    /**
     * The Metal pixel format for the renderer’s color output.
     */
    colorPixelFormat: Metal.MTLPixelFormat
    /**
     * The Metal pixel format for the renderer’s depth buffer.
     */
    depthPixelFormat: Metal.MTLPixelFormat
    /**
     * The Metal pixel format for the renderer’s stencil buffer.
     */
    stencilPixelFormat: Metal.MTLPixelFormat
    /**
     * The Metal command queue this renderer uses for rendering.
     */
    commandQueue: Metal.MTLCommandQueue
    /**
     * The node representing the listener’s position in the scene for use with positional audio effects.
     */
    audioListener: SceneKit.SCNNode
    currentViewport: CoreFoundation.CGRect
    usesReverseZ: Swift.Bool
}