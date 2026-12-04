import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * A circular impassable area to be avoided by agents.
 */
export class GKCircleObstacle extends GameplayKit.GKObstacle{
    /**
     * The radius of the obstacle.
     */
    radius: Swift.Float
    /**
     * The position of the obstacle.
     */
    position: Swift.SIMD2<Swift.Float>
    /**
     * Initializes a circular obstacle with the specified radius.
     * @paramLabel radius
     */
    constructor(radius: Swift.Float);
    /**
     * Initializes a circular obstacle with the specified radius.
     */
    constructor();
}