import * as ARKit from 'ARKit';
import * as SceneKit from 'SceneKit';

/**
 * Methods you can implement to mediate the automatic synchronization of SceneKit content with an AR session.
 */
export interface ARSCNViewDelegate<ARSCNViewDelegate> extends ARSessionObserver, NSObjectProtocol, SCNSceneRendererDelegate{
    /**
     * Tells the delegate that the SceneKit node corresponding to a removed AR anchor has been removed from the scene.
     * @paramLabel _
     * @paramLabel nodeFor
     */
    renderer<ARSCNViewDelegate>(param1: SceneKit.SCNSceneRenderer, nodeFor: ARKit.ARAnchor): SceneKit.SCNNode;
    /**
     * Tells the delegate that the SceneKit node corresponding to a removed AR anchor has been removed from the scene.
     * @paramLabel _
     * @paramLabel didAdd
     * @paramLabel for
     */
    renderer<ARSCNViewDelegate>(param1: SceneKit.SCNSceneRenderer, didAdd: SceneKit.SCNNode, _for: ARKit.ARAnchor): void;
    /**
     * Tells the delegate that the SceneKit node corresponding to a removed AR anchor has been removed from the scene.
     * @paramLabel _
     * @paramLabel willUpdate
     * @paramLabel for
     */
    renderer<ARSCNViewDelegate>(param1: SceneKit.SCNSceneRenderer, willUpdate: SceneKit.SCNNode, _for: ARKit.ARAnchor): void;
    /**
     * Tells the delegate that the SceneKit node corresponding to a removed AR anchor has been removed from the scene.
     * @paramLabel _
     * @paramLabel didUpdate
     * @paramLabel for
     */
    renderer<ARSCNViewDelegate>(param1: SceneKit.SCNSceneRenderer, didUpdate: SceneKit.SCNNode, _for: ARKit.ARAnchor): void;
    /**
     * Tells the delegate that the SceneKit node corresponding to a removed AR anchor has been removed from the scene.
     * @paramLabel _
     * @paramLabel didRemove
     * @paramLabel for
     */
    renderer<ARSCNViewDelegate>(param1: SceneKit.SCNSceneRenderer, didRemove: SceneKit.SCNNode, _for: ARKit.ARAnchor): void;
}