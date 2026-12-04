import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

/**
 * Methods your app can implement to participate in SceneKit’s animation loop or perform additional rendering. 
 */
export interface SCNSceneRendererDelegate<SCNSceneRendererDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the renderer has rendered the scene.
     * @paramLabel _
     * @paramLabel updateAtTime
     */
    renderer<SCNSceneRendererDelegate>(param1: SceneKit.SCNSceneRenderer, updateAtTime: Swift.Double): void;
    /**
     * Tells the delegate that the renderer has rendered the scene.
     * @paramLabel _
     * @paramLabel didApplyAnimationsAtTime
     */
    renderer<SCNSceneRendererDelegate>(param1: SceneKit.SCNSceneRenderer, didApplyAnimationsAtTime: Swift.Double): void;
    /**
     * Tells the delegate that the renderer has rendered the scene.
     * @paramLabel _
     * @paramLabel didSimulatePhysicsAtTime
     */
    renderer<SCNSceneRendererDelegate>(param1: SceneKit.SCNSceneRenderer, didSimulatePhysicsAtTime: Swift.Double): void;
    /**
     * Tells the delegate that the renderer has rendered the scene.
     * @paramLabel _
     * @paramLabel didApplyConstraintsAtTime
     */
    renderer<SCNSceneRendererDelegate>(param1: SceneKit.SCNSceneRenderer, didApplyConstraintsAtTime: Swift.Double): void;
    /**
     * Tells the delegate that the renderer has rendered the scene.
     * @paramLabel _
     * @paramLabel willRenderScene
     * @paramLabel atTime
     */
    renderer<SCNSceneRendererDelegate>(param1: SceneKit.SCNSceneRenderer, willRenderScene: SceneKit.SCNScene, atTime: Swift.Double): void;
    /**
     * Tells the delegate that the renderer has rendered the scene.
     * @paramLabel _
     * @paramLabel didRenderScene
     * @paramLabel atTime
     */
    renderer<SCNSceneRendererDelegate>(param1: SceneKit.SCNSceneRenderer, didRenderScene: SceneKit.SCNScene, atTime: Swift.Double): void;
}