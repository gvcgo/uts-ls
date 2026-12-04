import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';

/**
 * A helper class for managing the objects you organize in a quadtree.
 */
export class GKQuadtreeNode extends ObjectiveC.NSObject{
    /**
     * The axis-aligned bounding rectangle represented by the node.
     */
    quad: GameplayKit.GKQuad
    constructor();
}