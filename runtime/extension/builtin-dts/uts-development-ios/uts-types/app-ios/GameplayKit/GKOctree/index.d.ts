import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameplayKit from 'GameplayKit';

export class GKOctree<ElementType> extends ObjectiveC.NSObject{
    /**
     * Initializes an octree with the specified dimensions.
     * @paramLabel boundingBox
     * @paramLabel minimumCellSize
     */
    constructor<ElementType>(boundingBox: GameplayKit.GKBox, minimumCellSize: Swift.Float);
    /**
     * Adds an object to the tree corresponding to the specified volume of 3D space.
     * @paramLabel _
     * @paramLabel at
     */
    add<ElementType>(param1: ElementType, at: Swift.SIMD3<Swift.Float>): GameplayKit.GKOctreeNode;
    /**
     * Adds an object to the tree corresponding to the specified volume of 3D space.
     * @paramLabel _
     * @paramLabel in
     */
    add<ElementType>(param1: ElementType, _in: GameplayKit.GKBox): GameplayKit.GKOctreeNode;
    /**
     * Returns all objects whose corresponding locations overlap the specified volume.
     * @paramLabel at
     */
    elements<ElementType>(at: Swift.SIMD3<Swift.Float>): ElementType[];
    /**
     * Returns all objects whose corresponding locations overlap the specified volume.
     * @paramLabel in
     */
    elements<ElementType>(_in: GameplayKit.GKBox): ElementType[];
    /**
     * Searches for the specified object and removes it from the tree.
     * @paramLabel _
     */
    remove<ElementType>(param1: ElementType): Swift.Bool;
    /**
     * Searches for the specified object and removes it from the tree.
     * @paramLabel _
     * @paramLabel using
     */
    remove<ElementType>(param1: ElementType, using: GameplayKit.GKOctreeNode): Swift.Bool;
    /**
     * Initializes an octree with the specified dimensions.
     */
    constructor<ElementType>();
}