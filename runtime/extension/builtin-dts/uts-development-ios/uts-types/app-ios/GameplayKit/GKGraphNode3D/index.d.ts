import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * A node in a navigation graph, associated with a point in continuous 3D space.
 */
export class GKGraphNode3D extends GameplayKit.GKGraphNode{
    /**
     * The position of the node in continuous 2D space.
     */
    position: Swift.SIMD3<Swift.Float>
    /**
     * Creates a graph node with the specified point.
     * @paramLabel withPoint
     */
    static node(withPoint: Swift.SIMD3<Swift.Float>): GKGraphNode3D;
    /**
     * Initializes a graph node with the specified point.
     * @paramLabel point
     */
    constructor(point: Swift.SIMD3<Swift.Float>);
    /**
     * Initializes a graph node with the specified point.
     */
    constructor();
}