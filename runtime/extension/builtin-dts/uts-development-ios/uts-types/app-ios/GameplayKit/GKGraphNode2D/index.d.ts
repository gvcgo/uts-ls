import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * A node in a navigation graph, associated with a point in continuous 2D space.
 */
export class GKGraphNode2D extends GameplayKit.GKGraphNode{
    /**
     * The position of the node in continuous 2D space.
     */
    position: Swift.SIMD2<Swift.Float>
    /**
     * Creates a graph node with the specified point.
     * @paramLabel withPoint
     */
    static node(withPoint: Swift.SIMD2<Swift.Float>): GKGraphNode2D;
    /**
     * Initializes a graph node with the specified point.
     * @paramLabel point
     */
    constructor(point: Swift.SIMD2<Swift.Float>);
    /**
     * Initializes a graph node with the specified point.
     */
    constructor();
}