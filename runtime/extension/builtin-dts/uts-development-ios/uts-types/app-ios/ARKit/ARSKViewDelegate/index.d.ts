import * as ARKit from 'ARKit';
import * as SpriteKit from 'SpriteKit';

/**
 * Methods you can implement to mediate the automatic synchronization of SpriteKit content with an AR session. 
 */
export interface ARSKViewDelegate<ARSKViewDelegate> extends ARSessionObserver, NSObjectProtocol, SKViewDelegate{
    /**
     * Tells the delegate that the SpriteKit node corresponding to an AR anchor has been removed from the scene.
     * @paramLabel _
     * @paramLabel nodeFor
     */
    view<ARSKViewDelegate>(param1: ARKit.ARSKView, nodeFor: ARKit.ARAnchor): SpriteKit.SKNode;
    /**
     * Tells the delegate that the SpriteKit node corresponding to an AR anchor has been removed from the scene.
     * @paramLabel _
     * @paramLabel didAdd
     * @paramLabel for
     */
    view<ARSKViewDelegate>(param1: ARKit.ARSKView, didAdd: SpriteKit.SKNode, _for: ARKit.ARAnchor): void;
    /**
     * Tells the delegate that the SpriteKit node corresponding to an AR anchor has been removed from the scene.
     * @paramLabel _
     * @paramLabel willUpdate
     * @paramLabel for
     */
    view<ARSKViewDelegate>(param1: ARKit.ARSKView, willUpdate: SpriteKit.SKNode, _for: ARKit.ARAnchor): void;
    /**
     * Tells the delegate that the SpriteKit node corresponding to an AR anchor has been removed from the scene.
     * @paramLabel _
     * @paramLabel didUpdate
     * @paramLabel for
     */
    view<ARSKViewDelegate>(param1: ARKit.ARSKView, didUpdate: SpriteKit.SKNode, _for: ARKit.ARAnchor): void;
    /**
     * Tells the delegate that the SpriteKit node corresponding to an AR anchor has been removed from the scene.
     * @paramLabel _
     * @paramLabel didRemove
     * @paramLabel for
     */
    view<ARSKViewDelegate>(param1: ARKit.ARSKView, didRemove: SpriteKit.SKNode, _for: ARKit.ARAnchor): void;
}