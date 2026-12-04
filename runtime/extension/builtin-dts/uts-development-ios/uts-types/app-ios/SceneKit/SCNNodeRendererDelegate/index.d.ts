import * as SceneKit from 'SceneKit';

/**
 * Methods you can implement to use your own custom Metal or OpenGL drawing code to render content for a node. 
 */
export interface SCNNodeRendererDelegate<SCNNodeRendererDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate to perform rendering for a node.
     * @paramLabel _
     * @paramLabel renderer
     * @paramLabel arguments
     */
    renderNode<SCNNodeRendererDelegate>(param1: SceneKit.SCNNode, renderer: SceneKit.SCNRenderer, arguments: ): void;
}