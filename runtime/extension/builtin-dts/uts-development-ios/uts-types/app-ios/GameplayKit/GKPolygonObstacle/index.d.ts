import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * A polygon-shaped impassable area in a 2D game world. 
 */
export class GKPolygonObstacle extends GameplayKit.GKObstacle{
    /**
     * The number of vertices that define the polygon-shaped area of the obstacle.
     */
    vertexCount: Swift.Int
    /**
     * Returns the point coordinates of the specified vertex.
     * @paramLabel at
     */
    vertex(at: Swift.Int): Swift.SIMD2<Swift.Float>;
    constructor();
    /**
     * @paramLabel points
     */
    constructor(points: Swift.SIMD2<Swift.Float>[]);
}