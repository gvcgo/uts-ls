import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * A node in a navigation graph, associated with a position on a discrete two-dimensional grid.
 */
export class GKGridGraphNode extends GameplayKit.GKGraphNode{
    /**
     * The position of the node on a discrete integer grid.
     */
    gridPosition: Swift.SIMD2<Swift.Int32>
    /**
     * Initializes a graph node with the specified position on a grid.
     * @paramLabel gridPosition
     */
    constructor(gridPosition: Swift.SIMD2<Swift.Int32>);
    /**
     * Initializes a graph node with the specified position on a grid.
     */
    constructor();
}