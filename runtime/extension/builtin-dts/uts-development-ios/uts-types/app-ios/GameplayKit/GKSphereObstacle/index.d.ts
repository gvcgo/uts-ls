import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * A spherical impassable volume to be avoided by agents.
 */
export class GKSphereObstacle extends GameplayKit.GKObstacle{
    /**
     * The radius of the obstacle.
     */
    radius: Swift.Float
    /**
     * The position of the obstacle.
     */
    position: Swift.SIMD3<Swift.Float>
    /**
     * Initializes a spherical obstacle with the specified radius.
     * @paramLabel radius
     */
    constructor(radius: Swift.Float);
    /**
     * Initializes a spherical obstacle with the specified radius.
     */
    constructor();
}