import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as simd from 'simd';
import * as Swift from 'Swift';

/**
 * An agent that operates in a three-dimensional space.
 */
export class GKAgent3D extends GameplayKit.GKAgent{
    /**
     * The current position of the agent in 3D space.
     */
    position: Swift.SIMD3<Swift.Float>
    /**
     * The current velocity of the agent in 3D space.
     */
    velocity: Swift.SIMD3<Swift.Float>
    rightHanded: Swift.Bool
    /**
     * The orientation of the agent in 3D space.
     */
    rotation: simd.simd_float3x3
    /**
     * Causes the agent to evaluate its goals and update its position, rotation, and velocity accordingly.
     * @paramLabel deltaTime
     */
    update(deltaTime: Swift.Double): void;
    constructor();
}