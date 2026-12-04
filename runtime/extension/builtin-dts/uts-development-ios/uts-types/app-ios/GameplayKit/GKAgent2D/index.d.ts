import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * An agent that operates in a two-dimensional space. 
 */
export class GKAgent2D extends GameplayKit.GKAgent{
    /**
     * The current position of the agent in 2D space.
     */
    position: Swift.SIMD2<Swift.Float>
    /**
     * The current velocity of the agent in 2D space.
     */
    velocity: Swift.SIMD2<Swift.Float>
    /**
     * The rotation of the agent around the z-axis.
     */
    rotation: Swift.Float
    /**
     * Causes the agent to evaluate its goals and update its position, rotation, and velocity accordingly.
     * @paramLabel deltaTime
     */
    update(deltaTime: Swift.Double): void;
    constructor();
}