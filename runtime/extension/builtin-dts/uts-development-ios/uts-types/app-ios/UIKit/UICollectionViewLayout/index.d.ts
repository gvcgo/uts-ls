import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An abstract base class for generating layout information for a collection view.
 */
export class UICollectionViewLayout extends ObjectiveC.NSObject{
    /**
     * Creates a collection view layout object from data in a given unarchiver.
     */
    constructor();
    /**
     * Creates a collection view layout object from data in a given unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The collection view object currently using this layout object. 
     */
    collectionView: UIKit.UICollectionView
    /**
     * Invalidates the current layout using the information in the provided context object.
     */
    invalidateLayout(): void;
    /**
     * Invalidates the current layout using the information in the provided context object.
     * @paramLabel with
     */
    invalidateLayout(_with: UIKit.UICollectionViewLayoutInvalidationContext): void;
    /**
     * Registers a nib file for use in creating decoration views for a collection view. 
     * @paramLabel _
     * @paramLabel forDecorationViewOfKind
     */
    register(param1: Swift.AnyObject.Type, forDecorationViewOfKind: Swift.String): void;
    /**
     * Registers a nib file for use in creating decoration views for a collection view. 
     * @paramLabel _
     * @paramLabel forDecorationViewOfKind
     */
    register(param1: UIKit.UINib, forDecorationViewOfKind: Swift.String): void;
    /**
     * The class to use when creating layout attributes objects.
     */
    static layoutAttributesClass: Swift.AnyObject.Type
    /**
     * Returns the class to use when creating an invalidation context for the layout.
     */
    static invalidationContextClass: Swift.AnyObject.Type
    /**
     * Prepares the layout object for animated changes to the view’s bounds or the insertion or deletion of items.
     */
    prepare(): void;
    /**
     * Retrieves the layout attributes for all of the cells and views in the specified rectangle.
     * @paramLabel in
     */
    layoutAttributesForElements(_in: CoreFoundation.CGRect): UIKit.UICollectionViewLayoutAttributes[];
    /**
     * Retrieves layout information for an item at the specified index path with a corresponding cell.
     * @paramLabel at
     */
    layoutAttributesForItem(at: Foundation.IndexPath): UIKit.UICollectionViewLayoutAttributes;
    /**
     * Retrieves the layout attributes for the specified supplementary view. 
     * @paramLabel ofKind
     * @paramLabel at
     */
    layoutAttributesForSupplementaryView(ofKind: Swift.String, at: Foundation.IndexPath): UIKit.UICollectionViewLayoutAttributes;
    /**
     * Retrieves the layout attributes for the specified decoration view.
     * @paramLabel ofKind
     * @paramLabel at
     */
    layoutAttributesForDecorationView(ofKind: Swift.String, at: Foundation.IndexPath): UIKit.UICollectionViewLayoutAttributes;
    /**
     * Asks the layout object if changes to a self-sizing cell require a layout update. 
     * @paramLabel forBoundsChange
     */
    shouldInvalidateLayout(forBoundsChange: CoreFoundation.CGRect): Swift.Bool;
    /**
     * Retrieves a context object that identifies the items that are being interactively moved in the layout.
     * @paramLabel forBoundsChange
     */
    invalidationContext(forBoundsChange: CoreFoundation.CGRect): UIKit.UICollectionViewLayoutInvalidationContext;
    /**
     * Asks the layout object if changes to a self-sizing cell require a layout update. 
     * @paramLabel forPreferredLayoutAttributes
     * @paramLabel withOriginalAttributes
     */
    shouldInvalidateLayout(forPreferredLayoutAttributes: UIKit.UICollectionViewLayoutAttributes, withOriginalAttributes: UIKit.UICollectionViewLayoutAttributes): Swift.Bool;
    /**
     * Retrieves a context object that identifies the items that are being interactively moved in the layout.
     * @paramLabel forPreferredLayoutAttributes
     * @paramLabel withOriginalAttributes
     */
    invalidationContext(forPreferredLayoutAttributes: UIKit.UICollectionViewLayoutAttributes, withOriginalAttributes: UIKit.UICollectionViewLayoutAttributes): UIKit.UICollectionViewLayoutInvalidationContext;
    /**
     * Retrieves the point at which to stop scrolling. 
     * @paramLabel forProposedContentOffset
     * @paramLabel withScrollingVelocity
     */
    targetContentOffset(forProposedContentOffset: CoreFoundation.CGPoint, withScrollingVelocity: CoreFoundation.CGPoint): CoreFoundation.CGPoint;
    /**
     * Retrieves the point at which to stop scrolling. 
     * @paramLabel forProposedContentOffset
     */
    targetContentOffset(forProposedContentOffset: CoreFoundation.CGPoint): CoreFoundation.CGPoint;
    /**
     * The width and height of the collection view’s contents. 
     */
    collectionViewContentSize: CoreFoundation.CGSize
    /**
     * The direction of the language you used when designing your custom layout. 
     */
    developmentLayoutDirection: UIKit.UIUserInterfaceLayoutDirection
    /**
     * A Boolean value that indicates whether the horizontal coordinate system is automatically flipped at appropriate times.
     */
    flipsHorizontallyInOppositeLayoutDirection: Swift.Bool
    /**
     * Prepares the layout object for animated changes to the view’s bounds or the insertion or deletion of items.
     * @paramLabel forCollectionViewUpdates
     */
    prepare(forCollectionViewUpdates: UIKit.UICollectionViewUpdateItem[]): void;
    /**
     * Performs any additional animations or clean up needed during a collection view update. 
     */
    finalizeCollectionViewUpdates(): void;
    /**
     * Prepares the layout object for animated changes to the view’s bounds or the insertion or deletion of items.
     * @paramLabel forAnimatedBoundsChange
     */
    prepare(forAnimatedBoundsChange: CoreFoundation.CGRect): void;
    /**
     * Cleans up after any animated changes to the view’s bounds or after the insertion or deletion of items.
     */
    finalizeAnimatedBoundsChange(): void;
    /**
     * Tells the layout object that it is about to be removed as the layout for the collection view.
     * @paramLabel to
     */
    prepareForTransition(to: UIKit.UICollectionViewLayout): void;
    /**
     * Tells the layout object that it is about to be removed as the layout for the collection view.
     * @paramLabel from
     */
    prepareForTransition(from: UIKit.UICollectionViewLayout): void;
    /**
     * Tells the layout object to perform any final steps before the transition animations occur.
     */
    finalizeLayoutTransition(): void;
    /**
     * Retrieves the starting layout information for an item being inserted into the collection view.
     * @paramLabel at
     */
    initialLayoutAttributesForAppearingItem(at: Foundation.IndexPath): UIKit.UICollectionViewLayoutAttributes;
    /**
     * Retrieves the final layout information for an item that is about to be removed from the collection view.
     * @paramLabel at
     */
    finalLayoutAttributesForDisappearingItem(at: Foundation.IndexPath): UIKit.UICollectionViewLayoutAttributes;
    /**
     * Retrieves the starting layout information for a supplementary view being inserted into the collection view.
     * @paramLabel ofKind
     * @paramLabel at
     */
    initialLayoutAttributesForAppearingSupplementaryElement(ofKind: Swift.String, at: Foundation.IndexPath): UIKit.UICollectionViewLayoutAttributes;
    /**
     * Retrieves the final layout information for a supplementary view that is about to be removed from the collection view. 
     * @paramLabel ofKind
     * @paramLabel at
     */
    finalLayoutAttributesForDisappearingSupplementaryElement(ofKind: Swift.String, at: Foundation.IndexPath): UIKit.UICollectionViewLayoutAttributes;
    /**
     * Retrieves the starting layout information for a decoration view being inserted into the collection view.
     * @paramLabel ofKind
     * @paramLabel at
     */
    initialLayoutAttributesForAppearingDecorationElement(ofKind: Swift.String, at: Foundation.IndexPath): UIKit.UICollectionViewLayoutAttributes;
    /**
     * Retrieves the final layout information for a decoration view that is about to be removed from the collection view. 
     * @paramLabel ofKind
     * @paramLabel at
     */
    finalLayoutAttributesForDisappearingDecorationElement(ofKind: Swift.String, at: Foundation.IndexPath): UIKit.UICollectionViewLayoutAttributes;
    /**
     * Retrieves an array of index paths representing the supplementary views to remove. 
     * @paramLabel ofKind
     */
    indexPathsToDeleteForSupplementaryView(ofKind: Swift.String): Foundation.IndexPath[];
    /**
     * Retrieves an array of index paths representing the decoration views to remove. 
     * @paramLabel ofKind
     */
    indexPathsToDeleteForDecorationView(ofKind: Swift.String): Foundation.IndexPath[];
    /**
     * Retrieves an array of index paths for the supplementary views you want to add to the layout. 
     * @paramLabel ofKind
     */
    indexPathsToInsertForSupplementaryView(ofKind: Swift.String): Foundation.IndexPath[];
    /**
     * Retrieves an array of index paths representing the decoration views to add. 
     * @paramLabel ofKind
     */
    indexPathsToInsertForDecorationView(ofKind: Swift.String): Foundation.IndexPath[];
    /**
     * Retrieves the index path to for an item when it is at the specified location in the collection view’s bounds.
     * @paramLabel forInteractivelyMovingItem
     * @paramLabel withPosition
     */
    targetIndexPath(forInteractivelyMovingItem: Foundation.IndexPath, withPosition: CoreFoundation.CGPoint): Foundation.IndexPath;
    /**
     * Retrieves the layout attributes of an item when it is being moved interactively by the user.
     * @paramLabel at
     * @paramLabel withTargetPosition
     */
    layoutAttributesForInteractivelyMovingItem(at: Foundation.IndexPath, withTargetPosition: CoreFoundation.CGPoint): UIKit.UICollectionViewLayoutAttributes;
    /**
     * Retrieves a context object that identifies the items that are being interactively moved in the layout.
     * @paramLabel forInteractivelyMovingItems
     * @paramLabel withTargetPosition
     * @paramLabel previousIndexPaths
     * @paramLabel previousPosition
     */
    invalidationContext(forInteractivelyMovingItems: Foundation.IndexPath[], withTargetPosition: CoreFoundation.CGPoint, previousIndexPaths: Foundation.IndexPath[], previousPosition: CoreFoundation.CGPoint): UIKit.UICollectionViewLayoutInvalidationContext;
    /**
     * Retrieves a context object that identifies the items that were moved 
     * @paramLabel toFinalIndexPaths
     * @paramLabel previousIndexPaths
     * @paramLabel movementCancelled
     */
    invalidationContextForEndingInteractiveMovementOfItems(toFinalIndexPaths: Foundation.IndexPath[], previousIndexPaths: Foundation.IndexPath[], movementCancelled: Swift.Bool): UIKit.UICollectionViewLayoutInvalidationContext;
}