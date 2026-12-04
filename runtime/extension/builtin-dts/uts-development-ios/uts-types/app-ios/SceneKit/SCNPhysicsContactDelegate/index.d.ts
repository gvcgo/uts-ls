import * as SceneKit from 'SceneKit';

/**
 * Methods you can implement to respond when a contact or collision occurs between two physics bodies in a scene.
 */
export interface SCNPhysicsContactDelegate<SCNPhysicsContactDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that a contact has ended.
     * @paramLabel _
     * @paramLabel didBegin
     */
    physicsWorld<SCNPhysicsContactDelegate>(param1: SceneKit.SCNPhysicsWorld, didBegin: SceneKit.SCNPhysicsContact): void;
    /**
     * Tells the delegate that a contact has ended.
     * @paramLabel _
     * @paramLabel didUpdate
     */
    physicsWorld<SCNPhysicsContactDelegate>(param1: SceneKit.SCNPhysicsWorld, didUpdate: SceneKit.SCNPhysicsContact): void;
    /**
     * Tells the delegate that a contact has ended.
     * @paramLabel _
     * @paramLabel didEnd
     */
    physicsWorld<SCNPhysicsContactDelegate>(param1: SceneKit.SCNPhysicsWorld, didEnd: SceneKit.SCNPhysicsContact): void;
}