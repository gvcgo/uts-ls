import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * A polygonal path that can be followed by an agent.
 */
export class GKPath extends ObjectiveC.NSObject{
    /**
     * The radius of the path.
     */
    radius: Swift.Float
    /**
     * The number of vertices in the path.
     */
    numPoints: Swift.Int
    /**
     * A Boolean value that determines whether the path loops around on itself (that is, the path’s end point connects to its start point).
     */
    isCyclical: Swift.Bool
    /**
     * Initializes a path using the positions of the specified graph nodes.
     * @paramLabel graphNodes
     * @paramLabel radius
     */
    constructor(graphNodes: GameplayKit.GKGraphNode[], radius: Swift.Float);
    /**
     * Returns the 2D point at the specified index in the path’s list of vertices.
     * @paramLabel at
     */
    point(at: Swift.Int): Swift.SIMD2<Swift.Float>;
    /**
     * Returns the 2D point at the specified index in the path’s list of vertices.
     * @paramLabel at
     */
    float2(at: Swift.Int): Swift.SIMD2<Swift.Float>;
    /**
     * Returns the 3D point at the specified index in the path’s list of vertices.
     * @paramLabel at
     */
    float3(at: Swift.Int): Swift.SIMD3<Swift.Float>;
    /**
     * Initializes a path using the positions of the specified graph nodes.
     */
    constructor();
    /**
     * Initializes a path using the positions of the specified graph nodes.
     * @paramLabel points
     * @paramLabel radius
     * @paramLabel cyclical
     */
    constructor(points: Swift.SIMD2<Swift.Float>[], radius: Swift.Float, cyclical: Swift.Bool);
    /**
     * Initializes a path using the positions of the specified graph nodes.
     * @paramLabel points
     * @paramLabel radius
     * @paramLabel cyclical
     */
    constructor(points: Swift.SIMD3<Swift.Float>[], radius: Swift.Float, cyclical: Swift.Bool);
}