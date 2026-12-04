import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';

/**
 * A helper class for managing the objects you organize in an octree.
 */
export class GKOctreeNode extends ObjectiveC.NSObject{
    /**
     * The axis-aligned bounding box represented by the node.
     */
    box: GameplayKit.GKBox
    constructor();
}