import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as SpriteKit from 'SpriteKit';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';

/**
 * The driver of the physics engine in a scene; it exposes the ability for you to configure and query the physics system.
 */
export class SKPhysicsWorld extends ObjectiveC.NSObject{
    /**
     * A vector that specifies the gravitational acceleration applied to physics bodies in the physics world.
     */
    gravity: CoreFoundation.CGVector
    /**
     * The rate at which the simulation executes.
     */
    speed: CoreGraphics.CGFloat
    /**
     * A delegate that is called when two physics bodies come in contact with each other.
     */
    contactDelegate: SpriteKit.SKPhysicsContactDelegate
    /**
     * Adds a joint to the physics world. 
     * @paramLabel _
     */
    add(param1: SpriteKit.SKPhysicsJoint): void;
    /**
     * Removes a specific joint from the physics world.
     * @paramLabel _
     */
    remove(param1: SpriteKit.SKPhysicsJoint): void;
    /**
     * Removes all joints from the physics world.
     */
    removeAllJoints(): void;
    /**
     * Samples all of the field nodes in the scene and returns the summation of their forces at that point.
     * @paramLabel at
     */
    sampleFields(at: Swift.SIMD3<Swift.Float>): Swift.SIMD3<Swift.Float>;
    /**
     * Searches for the first physics body that intersects the specified rectangle.
     * @paramLabel at
     */
    body(at: CoreFoundation.CGPoint): SpriteKit.SKPhysicsBody;
    /**
     * Searches for the first physics body that intersects the specified rectangle.
     * @paramLabel in
     */
    body(_in: CoreFoundation.CGRect): SpriteKit.SKPhysicsBody;
    /**
     * Searches for the first physics body that intersects the specified rectangle.
     * @paramLabel alongRayStart
     * @paramLabel end
     */
    body(alongRayStart: CoreFoundation.CGPoint, end: CoreFoundation.CGPoint): SpriteKit.SKPhysicsBody;
    /**
     * Enumerates all the physics bodies in the scene that intersect the specified rectangle.
     * @paramLabel at
     * @paramLabel using
     */
    enumerateBodies(at: CoreFoundation.CGPoint, using: (param0: [SpriteKit.SKPhysicsBody, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Enumerates all the physics bodies in the scene that intersect the specified rectangle.
     * @paramLabel in
     * @paramLabel using
     */
    enumerateBodies(_in: CoreFoundation.CGRect, using: (param0: [SpriteKit.SKPhysicsBody, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Enumerates all the physics bodies in the scene that intersect the specified rectangle.
     * @paramLabel alongRayStart
     * @paramLabel end
     * @paramLabel using
     */
    enumerateBodies(alongRayStart: CoreFoundation.CGPoint, end: CoreFoundation.CGPoint, using: (param0: [SpriteKit.SKPhysicsBody, CoreFoundation.CGPoint, CoreFoundation.CGVector, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    constructor();
}