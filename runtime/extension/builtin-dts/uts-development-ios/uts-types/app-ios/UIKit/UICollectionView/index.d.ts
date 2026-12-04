export * from "./SupplementaryRegistration"
export * from "./CellRegistration"
export * from "./SelfSizingInvalidation"
export * from "./ReorderingCadence"
export * from "./ScrollPosition"
export * from "./ElementCategory"
export * from "./ScrollDirection"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * An object that manages an ordered collection of data items and presents them using customizable layouts.
 */
export class UICollectionView extends UIKit.UIScrollView{
    /**
     * Creates a collection view object from data in a given unarchiver.
     * @paramLabel frame
     * @paramLabel collectionViewLayout
     */
    constructor(frame: CoreFoundation.CGRect, collectionViewLayout: UIKit.UICollectionViewLayout);
    /**
     * Creates a collection view object from data in a given unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The layout used to organize the collected view’s items. 
     */
    collectionViewLayout: UIKit.UICollectionViewLayout
    /**
     * The object that acts as the delegate of the collection view.
     */
    delegate: UIKit.UICollectionViewDelegate
    /**
     * The object that provides the data for the collection view.
     */
    dataSource: UIKit.UICollectionViewDataSource
    /**
     * The object that acts as the prefetching data source for the collection view, receiving notifications of upcoming cell data requirements.
     */
    prefetchDataSource: UIKit.UICollectionViewDataSourcePrefetching
    /**
     * A Boolean value that indicates whether cell and data prefetching are enabled.
     */
    isPrefetchingEnabled: Swift.Bool
    /**
     * The delegate object that manages the dragging of items from the collection view.
     */
    dragDelegate: UIKit.UICollectionViewDragDelegate
    /**
     * The delegate object that manages the dropping of items into the collection view.
     */
    dropDelegate: UIKit.UICollectionViewDropDelegate
    /**
     * A Boolean value that indicates whether the collection view supports dragging content.
     */
    dragInteractionEnabled: Swift.Bool
    /**
     * The collection view’s context menu interaction.
     */
    contextMenuInteraction: UIKit.UIContextMenuInteraction
    /**
     * The speed at which items in the collection view are reordered to show potential drop locations.
     */
    reorderingCadence: UIKit.UICollectionView.ReorderingCadence
    /**
     * The mode that the collection view uses for invalidating the size of self-sizing cells.
     */
    selfSizingInvalidation: UIKit.UICollectionView.SelfSizingInvalidation
    /**
     * The view that provides the background appearance.
     */
    backgroundView: UIKit.UIView
    /**
     * Registers a nib file for use in creating supplementary views for the collection view.
     * @paramLabel _
     * @paramLabel forCellWithReuseIdentifier
     */
    register(param1: Swift.AnyObject.Type, forCellWithReuseIdentifier: Swift.String): void;
    /**
     * Registers a nib file for use in creating supplementary views for the collection view.
     * @paramLabel _
     * @paramLabel forCellWithReuseIdentifier
     */
    register(param1: UIKit.UINib, forCellWithReuseIdentifier: Swift.String): void;
    /**
     * Registers a nib file for use in creating supplementary views for the collection view.
     * @paramLabel _
     * @paramLabel forSupplementaryViewOfKind
     * @paramLabel withReuseIdentifier
     */
    register(param1: Swift.AnyObject.Type, forSupplementaryViewOfKind: Swift.String, withReuseIdentifier: Swift.String): void;
    /**
     * Registers a nib file for use in creating supplementary views for the collection view.
     * @paramLabel _
     * @paramLabel forSupplementaryViewOfKind
     * @paramLabel withReuseIdentifier
     */
    register(param1: UIKit.UINib, forSupplementaryViewOfKind: Swift.String, withReuseIdentifier: Swift.String): void;
    /**
     * Dequeues a reusable cell object located by its identifier.
     * @paramLabel withReuseIdentifier
     * @paramLabel for
     */
    dequeueReusableCell(withReuseIdentifier: Swift.String, _for: Foundation.IndexPath): UIKit.UICollectionViewCell;
    /**
     * Dequeues a reusable supplementary view located by its identifier and kind.
     * @paramLabel ofKind
     * @paramLabel withReuseIdentifier
     * @paramLabel for
     */
    dequeueReusableSupplementaryView(ofKind: Swift.String, withReuseIdentifier: Swift.String, _for: Foundation.IndexPath): UIKit.UICollectionReusableView;
    /**
     * A Boolean value that indicates whether users can select items in the collection view.
     */
    allowsSelection: Swift.Bool
    /**
     * A Boolean value that determines whether users can select more than one item in the collection view.
     */
    allowsMultipleSelection: Swift.Bool
    /**
     * The index paths for the selected items.
     */
    indexPathsForSelectedItems: Foundation.IndexPath[]
    /**
     * Selects the item at the specified index path and optionally scrolls it into view.
     * @paramLabel at
     * @paramLabel animated
     * @paramLabel scrollPosition
     */
    selectItem(at: Foundation.IndexPath, animated: Swift.Bool, scrollPosition: UIKit.UICollectionView.ScrollPosition): void;
    /**
     * Deselects the item at the specified index.
     * @paramLabel at
     * @paramLabel animated
     */
    deselectItem(at: Foundation.IndexPath, animated: Swift.Bool): void;
    /**
     * A Boolean value that indicates whether the collection view contains drop placeholders or is reordering its items as part of handling a drop.
     */
    hasUncommittedUpdates: Swift.Bool
    /**
     * Reloads all of the data for the collection view.
     */
    reloadData(): void;
    /**
     * Changes the collection view’s layout and notifies you when the animations complete.
     * @paramLabel _
     * @paramLabel animated
     */
    setCollectionViewLayout(param1: UIKit.UICollectionViewLayout, animated: Swift.Bool): void;
    /**
     * Changes the collection view’s layout and notifies you when the animations complete.
     * @paramLabel _
     * @paramLabel animated
     * @paramLabel completion
     */
    setCollectionViewLayout(param1: UIKit.UICollectionViewLayout, animated: Swift.Bool, completion: (param0: (Swift.Bool))=> void): void;
    /**
     * Changes the collection view’s current layout using an interactive transition effect. 
     * @paramLabel to
     * @paramLabel completion
     */
    startInteractiveTransition(to: UIKit.UICollectionViewLayout, completion: (param0: [Swift.Bool, Swift.Bool])=> void): UIKit.UICollectionViewTransitionLayout;
    /**
     * Tells the collection view to finish an interactive transition by installing the intended target layout. 
     */
    finishInteractiveTransition(): void;
    /**
     * Tells the collection view to cancel an interactive transition and return to its original layout object.
     */
    cancelInteractiveTransition(): void;
    /**
     * The number of sections displayed by the collection view. 
     */
    numberOfSections: Swift.Int
    /**
     * Fetches the count of items in the specified section.
     * @paramLabel inSection
     */
    numberOfItems(inSection: Swift.Int): Swift.Int;
    /**
     * Gets the layout information for the item at the specified index path.
     * @paramLabel at
     */
    layoutAttributesForItem(at: Foundation.IndexPath): UIKit.UICollectionViewLayoutAttributes;
    /**
     * Gets the layout information for the specified supplementary view.
     * @paramLabel ofKind
     * @paramLabel at
     */
    layoutAttributesForSupplementaryElement(ofKind: Swift.String, at: Foundation.IndexPath): UIKit.UICollectionViewLayoutAttributes;
    /**
     * Gets the index path of the item at the specified point in the collection view.
     * @paramLabel at
     */
    indexPathForItem(at: CoreFoundation.CGPoint): Foundation.IndexPath;
    /**
     * Gets the index path of the specified cell. 
     * @paramLabel for
     */
    indexPath(_for: UIKit.UICollectionViewCell): Foundation.IndexPath;
    /**
     * Gets the cell object at the index path you specify.
     * @paramLabel at
     */
    cellForItem(at: Foundation.IndexPath): UIKit.UICollectionViewCell;
    /**
     * An array of visible cells currently displayed by the collection view. 
     */
    visibleCells: UIKit.UICollectionViewCell[]
    /**
     * An array of the visible items in the collection view.
     */
    indexPathsForVisibleItems: Foundation.IndexPath[]
    /**
     * Gets the supplementary view at the specified index path.
     * @paramLabel forElementKind
     * @paramLabel at
     */
    supplementaryView(forElementKind: Swift.String, at: Foundation.IndexPath): UIKit.UICollectionReusableView;
    /**
     * Gets an array of the visible supplementary views of the specified kind.
     * @paramLabel ofKind
     */
    visibleSupplementaryViews(ofKind: Swift.String): UIKit.UICollectionReusableView[];
    /**
     * Gets the index paths of all visible supplementary views of the specified type.
     * @paramLabel ofKind
     */
    indexPathsForVisibleSupplementaryElements(ofKind: Swift.String): Foundation.IndexPath[];
    /**
     * Scrolls the collection view contents until the specified item is visible.
     * @paramLabel at
     * @paramLabel at
     * @paramLabel animated
     */
    scrollToItem(at: Foundation.IndexPath, at: UIKit.UICollectionView.ScrollPosition, animated: Swift.Bool): void;
    /**
     * Inserts new sections at the specified indexes. 
     * @paramLabel _
     */
    insertSections(param1: Foundation.IndexSet): void;
    /**
     * Deletes the sections at the specified indexes. 
     * @paramLabel _
     */
    deleteSections(param1: Foundation.IndexSet): void;
    /**
     * Moves a section from one location to another in the collection view. 
     * @paramLabel _
     * @paramLabel toSection
     */
    moveSection(param1: Swift.Int, toSection: Swift.Int): void;
    /**
     * Reloads the data in the specified sections of the collection view.
     * @paramLabel _
     */
    reloadSections(param1: Foundation.IndexSet): void;
    /**
     * Inserts new items at the specified index paths.
     * @paramLabel at
     */
    insertItems(at: Foundation.IndexPath[]): void;
    /**
     * Deletes the items at the specified index paths. 
     * @paramLabel at
     */
    deleteItems(at: Foundation.IndexPath[]): void;
    /**
     * Moves an item from one location to another in the collection view.
     * @paramLabel at
     * @paramLabel to
     */
    moveItem(at: Foundation.IndexPath, to: Foundation.IndexPath): void;
    /**
     * Reloads just the items at the specified index paths.
     * @paramLabel at
     */
    reloadItems(at: Foundation.IndexPath[]): void;
    /**
     * Updates the data for the items at the index paths you specify, preserving the existing cells for the items.
     * @paramLabel at
     */
    reconfigureItems(at: Foundation.IndexPath[]): void;
    /**
     * Animates multiple insert, delete, reload, and move operations as a group.
     * @paramLabel _
     * @paramLabel completion
     */
    performBatchUpdates(param1: (param0: void)=> void, completion: (param0: (Swift.Bool))=> void): void;
    /**
     * Initiates the interactive movement of the item at the specified index path.
     * @paramLabel at
     */
    beginInteractiveMovementForItem(at: Foundation.IndexPath): Swift.Bool;
    /**
     * Updates the position of the item within the collection view’s bounds.
     * @paramLabel _
     */
    updateInteractiveMovementTargetPosition(param1: CoreFoundation.CGPoint): void;
    /**
     * Ends interactive movement tracking and moves the target item to its new location.  
     */
    endInteractiveMovement(): void;
    /**
     * Ends interactive movement tracking and returns the target item to its original location.
     */
    cancelInteractiveMovement(): void;
    /**
     * A Boolean value that indicates whether the collection view automatically assigns the focus to the item at the last focused index path.
     */
    remembersLastFocusedIndexPath: Swift.Bool
    /**
     * A Boolean value that triggers an automatic selection when focus moves to a cell.
     */
    selectionFollowsFocus: Swift.Bool
    /**
     * A Boolean value that determines whether the collection view allows its cells to become focused.
     */
    allowsFocus: Swift.Bool
    /**
     * A Boolean value that determines whether the collection view allows its cells to become focused in edit mode.
     */
    allowsFocusDuringEditing: Swift.Bool
    /**
     * A Boolean value that indicates whether items were lifted from the collection view and have not yet been dropped.
     */
    hasActiveDrag: Swift.Bool
    /**
     * A Boolean value that indicates whether the collection view is currently tracking a drop session.
     */
    hasActiveDrop: Swift.Bool
    /**
     * A Boolean value that determines whether the collection view is in editing mode.
     */
    isEditing: Swift.Bool
    /**
     * A Boolean value that determines whether users can select cells while the collection view is in editing mode.
     */
    allowsSelectionDuringEditing: Swift.Bool
    /**
     * A Boolean value that controls whether users can select more than one cell simultaneously in editing mode.
     */
    allowsMultipleSelectionDuringEditing: Swift.Bool
    /**
     * Creates a collection view object from data in a given unarchiver.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates a collection view object from data in a given unarchiver.
     */
    constructor();
    /**
     * A supplementary view that identifies the header for a given section.
     */
    static elementKindSectionHeader: Swift.String
    /**
     * A supplementary view that identifies the footer for a given section.
     */
    static elementKindSectionFooter: Swift.String
    /**
     * @paramLabel using
     * @paramLabel for
     * @paramLabel item
     */
    dequeueConfiguredReusableCell<Cell, Item>(using: UIKit.UICollectionView.CellRegistration<Cell, Item>, _for: Foundation.IndexPath, item: Item): Cell;
    /**
     * @paramLabel using
     * @paramLabel for
     */
    dequeueConfiguredReusableSupplementary<Supplementary>(using: UIKit.UICollectionView.SupplementaryRegistration<Supplementary>, _for: Foundation.IndexPath): Supplementary;
}