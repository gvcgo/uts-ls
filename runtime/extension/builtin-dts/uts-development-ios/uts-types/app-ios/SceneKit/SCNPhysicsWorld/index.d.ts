export * from "./TestSearchMode"
export * from "./TestOption"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

/**
 * The global simulation of collisions, gravity, joints, and other physics effects in a scene.
 */
export class SCNPhysicsWorld extends ObjectiveC.NSObject{
    /**
     * A vector that specifies the gravitational acceleration applied to physics bodies in the physics world.
     */
    gravity: SceneKit.SCNVector3
    /**
     * The rate at which the simulation executes.
     */
    speed: CoreGraphics.CGFloat
    /**
     * The time interval between updates to the physics simulation.
     */
    timeStep: Swift.Double
    /**
     * A delegate that is called when two physics bodies come in contact with each other.
     */
    contactDelegate: SceneKit.SCNPhysicsContactDelegate
    /**
     * Adds a behavior to the physics world.
     * @paramLabel _
     */
    addBehavior(param1: SceneKit.SCNPhysicsBehavior): void;
    /**
     * Removes a behavior from the physics world.
     * @paramLabel _
     */
    removeBehavior(param1: SceneKit.SCNPhysicsBehavior): void;
    /**
     * Removes all behaviors affecting bodies in the physics world.
     */
    removeAllBehaviors(): void;
    /**
     * The list of behaviors affecting bodies in the physics world.
     */
    allBehaviors: SceneKit.SCNPhysicsBehavior[]
    /**
     * Searches for physics bodies along a line segment between two points in the physics world.
     * @paramLabel from
     * @paramLabel to
     * @paramLabel options
     */
    rayTestWithSegment(from: SceneKit.SCNVector3, to: SceneKit.SCNVector3, options: ): SceneKit.SCNHitTestResult[];
    /**
     * Checks for contacts between two physics bodies.
     * @paramLabel _
     * @paramLabel _
     * @paramLabel options
     */
    contactTestBetween(param1: SceneKit.SCNPhysicsBody, param2: SceneKit.SCNPhysicsBody, options: ): SceneKit.SCNPhysicsContact[];
    /**
     * Checks for contacts between one physics body and any other bodies in the physics world.
     * @paramLabel with
     * @paramLabel options
     */
    contactTest(_with: SceneKit.SCNPhysicsBody, options: ): SceneKit.SCNPhysicsContact[];
    /**
     * Searches for physics bodies in the space formed by moving a convex shape through the physics world.
     * @paramLabel with
     * @paramLabel from
     * @paramLabel to
     * @paramLabel options
     */
    convexSweepTest(_with: SceneKit.SCNPhysicsShape, from: SceneKit.SCNMatrix4, to: SceneKit.SCNMatrix4, options: ): SceneKit.SCNPhysicsContact[];
    /**
     * Forces the physics engine to reevaluate possible collisions between physics bodies.
     */
    updateCollisionPairs(): void;
    constructor();
}