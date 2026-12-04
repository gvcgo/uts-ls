import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameplayKit from 'GameplayKit';

export class GKQuadtree<ElementType> extends ObjectiveC.NSObject{
    /**
     * Initializes a quadtree with the specified dimensions.
     * @paramLabel boundingQuad
     * @paramLabel minimumCellSize
     */
    constructor<ElementType>(boundingQuad: GameplayKit.GKQuad, minimumCellSize: Swift.Float);
    /**
     * Adds an object to the tree corresponding to the specified region of 2D space.
     * @paramLabel _
     * @paramLabel at
     */
    add<ElementType>(param1: ElementType, at: Swift.SIMD2<Swift.Float>): GameplayKit.GKQuadtreeNode;
    /**
     * Adds an object to the tree corresponding to the specified region of 2D space.
     * @paramLabel _
     * @paramLabel in
     */
    add<ElementType>(param1: ElementType, _in: GameplayKit.GKQuad): GameplayKit.GKQuadtreeNode;
    /**
     * Returns all objects whose corresponding locations overlap the specified region.
     * @paramLabel at
     */
    elements<ElementType>(at: Swift.SIMD2<Swift.Float>): ElementType[];
    /**
     * Returns all objects whose corresponding locations overlap the specified region.
     * @paramLabel in
     */
    elements<ElementType>(_in: GameplayKit.GKQuad): ElementType[];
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
    remove<ElementType>(param1: ElementType, using: GameplayKit.GKQuadtreeNode): Swift.Bool;
    /**
     * Initializes a quadtree with the specified dimensions.
     */
    constructor<ElementType>();
}