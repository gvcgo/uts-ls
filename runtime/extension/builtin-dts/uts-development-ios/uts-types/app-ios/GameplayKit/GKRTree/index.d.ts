import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

export class GKRTree<ElementType> extends ObjectiveC.NSObject{
    /**
     * The number of elements to reserve space for when searching.
     */
    queryReserve: Swift.Int
    /**
     * Initializes a new R-tree object.
     * @paramLabel maxNumberOfChildren
     */
    constructor<ElementType>(maxNumberOfChildren: Swift.Int);
    /**
     * Adds the specified object to the tree.
     * @paramLabel _
     * @paramLabel boundingRectMin
     * @paramLabel boundingRectMax
     * @paramLabel splitStrategy
     */
    addElement<ElementType>(param1: ElementType, boundingRectMin: Swift.SIMD2<Swift.Float>, boundingRectMax: Swift.SIMD2<Swift.Float>, splitStrategy: GameplayKit.GKRTreeSplitStrategy): void;
    /**
     * Removes the specified object from the tree.
     * @paramLabel _
     * @paramLabel boundingRectMin
     * @paramLabel boundingRectMax
     */
    removeElement<ElementType>(param1: ElementType, boundingRectMin: Swift.SIMD2<Swift.Float>, boundingRectMax: Swift.SIMD2<Swift.Float>): void;
    /**
     * Searches the tree and returns all elements found within the specified bounding region.
     * @paramLabel inBoundingRectMin
     * @paramLabel rectMax
     */
    elements<ElementType>(inBoundingRectMin: Swift.SIMD2<Swift.Float>, rectMax: Swift.SIMD2<Swift.Float>): ElementType[];
    /**
     * Initializes a new R-tree object.
     */
    constructor<ElementType>();
}