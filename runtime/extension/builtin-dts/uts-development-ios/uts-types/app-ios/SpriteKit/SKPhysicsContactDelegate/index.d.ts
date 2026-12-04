import * as SpriteKit from 'SpriteKit';

/**
 * Methods your app can implement to respond when physics bodies come into contact. 
 */
export interface SKPhysicsContactDelegate<SKPhysicsContactDelegate> extends NSObjectProtocol{
    /**
     * Called when two bodies first contact each other.
     * @paramLabel _
     */
    didBegin<SKPhysicsContactDelegate>(param1: SpriteKit.SKPhysicsContact): void;
    /**
     * Called when the contact ends between two physics bodies.
     * @paramLabel _
     */
    didEnd<SKPhysicsContactDelegate>(param1: SpriteKit.SKPhysicsContact): void;
}