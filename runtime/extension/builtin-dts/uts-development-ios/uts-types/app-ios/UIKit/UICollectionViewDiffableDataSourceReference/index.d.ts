import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * The Swift representation of the Objective-C object you use to manage data and provide items for a collection view.
 */
export class UICollectionViewDiffableDataSourceReference extends ObjectiveC.NSObject{
    /**
     * Creates a diffable data source with the specified cell provider, and connects it to the specified collection view.
     * @paramLabel collectionView
     * @paramLabel cellProvider
     */
    constructor(collectionView: UIKit.UICollectionView, cellProvider: (param0: [UIKit.UICollectionView, Foundation.IndexPath, any])=> UIKit.UICollectionViewCell);
    /**
     * The closure that configures and returns the collection view’s supplementary views, such as headers and footers, from the diffable data source.
     */
    supplementaryViewProvider: (param0: [UIKit.UICollectionView, Swift.String, Foundation.IndexPath])=> UIKit.UICollectionReusableView
    /**
     * Returns a representation of the current state of the data in the specified section of the collection view.
     */
    snapshot(): UIKit.NSDiffableDataSourceSnapshotReference;
    /**
     * Updates the section UI to reflect the state of the data in the specified snapshot, optionally animating the UI changes and executing a completion handler.
     * @paramLabel _
     * @paramLabel animatingDifferences
     */
    applySnapshot(param1: UIKit.NSDiffableDataSourceSnapshotReference, animatingDifferences: Swift.Bool): void;
    /**
     * Updates the section UI to reflect the state of the data in the specified snapshot, optionally animating the UI changes and executing a completion handler.
     * @paramLabel _
     * @paramLabel animatingDifferences
     * @paramLabel completion
     */
    applySnapshot(param1: UIKit.NSDiffableDataSourceSnapshotReference, animatingDifferences: Swift.Bool, completion: (param0: void)=> void): void;
    /**
     * Updates the section UI to reflect the state of the data in the specified snapshot, optionally animating the UI changes and executing a completion handler.
     * @paramLabel usingReloadData
     */
    applySnapshot(usingReloadData: UIKit.NSDiffableDataSourceSnapshotReference): void;
    /**
     * Updates the section UI to reflect the state of the data in the specified snapshot, optionally animating the UI changes and executing a completion handler.
     * @paramLabel usingReloadData
     * @paramLabel completion
     */
    applySnapshot(usingReloadData: UIKit.NSDiffableDataSourceSnapshotReference, completion: (param0: void)=> void): void;
    /**
     * Returns an identifier for the section at the index you specify in the collection view.
     * @paramLabel for
     */
    sectionIdentifier(_for: Swift.Int): any;
    /**
     * Returns an index for the section with the identifier you specify in the collection view.
     * @paramLabel forSectionIdentifier
     */
    index(forSectionIdentifier: any): Swift.Int;
    /**
     * Returns an identifier for the item at the specified index path in the collection view.
     * @paramLabel for
     */
    itemIdentifier(_for: Foundation.IndexPath): any;
    /**
     * Returns an index path for the item with the specified identifier in the collection view.
     * @paramLabel forItemIdentifier
     */
    indexPath(forItemIdentifier: any): Foundation.IndexPath;
    /**
     * The diffable data source’s handlers for reordering items.
     */
    reorderingHandlers: UIKit.__UICollectionViewDiffableDataSourceReorderingHandlers
    /**
     * Updates the section UI to reflect the state of the data in the specified snapshot, optionally animating the UI changes and executing a completion handler.
     * @paramLabel _
     * @paramLabel toSection
     * @paramLabel animatingDifferences
     */
    applySnapshot(param1: UIKit.NSDiffableDataSourceSectionSnapshotReference, toSection: any, animatingDifferences: Swift.Bool): void;
    /**
     * Updates the section UI to reflect the state of the data in the specified snapshot, optionally animating the UI changes and executing a completion handler.
     * @paramLabel _
     * @paramLabel toSection
     * @paramLabel animatingDifferences
     * @paramLabel completion
     */
    applySnapshot(param1: UIKit.NSDiffableDataSourceSectionSnapshotReference, toSection: any, animatingDifferences: Swift.Bool, completion: (param0: void)=> void): void;
    /**
     * Returns a representation of the current state of the data in the specified section of the collection view.
     * @paramLabel forSection
     */
    snapshot(forSection: any): UIKit.NSDiffableDataSourceSectionSnapshotReference;
    /**
     * The diffable data source’s handlers for expanding and collapsing items.
     */
    sectionSnapshotHandlers: UIKit.__UICollectionViewDiffableDataSourceSectionSnapshotHandlers
}