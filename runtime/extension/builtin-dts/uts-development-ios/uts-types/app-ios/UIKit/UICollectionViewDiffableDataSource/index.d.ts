export * from "./SectionSnapshotHandlers"
export * from "./ReorderingHandlers"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export class UICollectionViewDiffableDataSource<SectionIdentifierType, ItemIdentifierType> extends ObjectiveC.NSObject{
    /**
     * The closure that configures and returns the collection view’s supplementary views, such as headers and footers, from the diffable data source.
     */
    supplementaryViewProvider: (param0: [UIKit.UICollectionView, Swift.String, Foundation.IndexPath])=> UIKit.UICollectionReusableView
    /**
     * Creates a diffable data source with the specified cell provider, and connects it to the specified collection view.
     * @paramLabel collectionView
     * @paramLabel cellProvider
     */
    constructor<SectionIdentifierType, ItemIdentifierType>(collectionView: UIKit.UICollectionView, cellProvider: (param0: [UIKit.UICollectionView, Foundation.IndexPath, ItemIdentifierType])=> UIKit.UICollectionViewCell);
    /**
     * Updates the section UI to reflect the state of the data in the specified snapshot, optionally animating the UI changes.
     * @paramLabel _
     * @paramLabel animatingDifferences
     * @paramLabel completion
     */
    apply<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.NSDiffableDataSourceSnapshot<SectionIdentifierType, ItemIdentifierType>, animatingDifferences: Swift.Bool, completion: (param0: void)=> void): void;
    /**
     * Updates the section UI to reflect the state of the data in the specified snapshot, optionally animating the UI changes.
     * @paramLabel _
     * @paramLabel animatingDifferences
     */
    apply<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.NSDiffableDataSourceSnapshot<SectionIdentifierType, ItemIdentifierType>, animatingDifferences: Swift.Bool): void;
    /**
     * Resets the UI to reflect the state of the data in the snapshot without computing a diff or animating the changes, optionally executing a completion handler. 
     * @paramLabel _
     * @paramLabel completion
     */
    applySnapshotUsingReloadData<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.NSDiffableDataSourceSnapshot<SectionIdentifierType, ItemIdentifierType>, completion: (param0: void)=> void): void;
    /**
     * Resets the UI to reflect the state of the data in the snapshot without computing a diff or animating the changes, optionally executing a completion handler. 
     * @paramLabel _
     */
    applySnapshotUsingReloadData<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.NSDiffableDataSourceSnapshot<SectionIdentifierType, ItemIdentifierType>): void;
    /**
     * Returns a representation of the current state of the data in the specified section of the collection view.
     */
    snapshot<SectionIdentifierType, ItemIdentifierType>(): UIKit.NSDiffableDataSourceSnapshot<SectionIdentifierType, ItemIdentifierType>;
    /**
     * Returns an identifier for the section at the index you specify in the collection view.
     * @paramLabel for
     */
    sectionIdentifier<SectionIdentifierType, ItemIdentifierType>(_for: Swift.Int): SectionIdentifierType;
    /**
     * Returns an index for the section with the identifier you specify in the collection view.
     * @paramLabel for
     */
    index<SectionIdentifierType, ItemIdentifierType>(_for: SectionIdentifierType): Swift.Int;
    /**
     * Returns an identifier for the item at the specified index path in the collection view.
     * @paramLabel for
     */
    itemIdentifier<SectionIdentifierType, ItemIdentifierType>(_for: Foundation.IndexPath): ItemIdentifierType;
    /**
     * Returns an index path for the item with the specified identifier in the collection view.
     * @paramLabel for
     */
    indexPath<SectionIdentifierType, ItemIdentifierType>(_for: ItemIdentifierType): Foundation.IndexPath;
    /**
     * Returns the number of sections in the collection view.
     * @paramLabel in
     */
    numberOfSections<SectionIdentifierType, ItemIdentifierType>(_in: UIKit.UICollectionView): Swift.Int;
    /**
     * Returns the index path of the item that corresponds to the specified index title in the collection view.
     * @paramLabel _
     * @paramLabel numberOfItemsInSection
     */
    collectionView<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.UICollectionView, numberOfItemsInSection: Swift.Int): Swift.Int;
    /**
     * Returns the index path of the item that corresponds to the specified index title in the collection view.
     * @paramLabel _
     * @paramLabel cellForItemAt
     */
    collectionView<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.UICollectionView, cellForItemAt: Foundation.IndexPath): UIKit.UICollectionViewCell;
    /**
     * Returns the index path of the item that corresponds to the specified index title in the collection view.
     * @paramLabel _
     * @paramLabel viewForSupplementaryElementOfKind
     * @paramLabel at
     */
    collectionView<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.UICollectionView, viewForSupplementaryElementOfKind: Swift.String, at: Foundation.IndexPath): UIKit.UICollectionReusableView;
    /**
     * Returns the index path of the item that corresponds to the specified index title in the collection view.
     * @paramLabel _
     * @paramLabel canMoveItemAt
     */
    collectionView<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.UICollectionView, canMoveItemAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Returns the index path of the item that corresponds to the specified index title in the collection view.
     * @paramLabel _
     * @paramLabel moveItemAt
     * @paramLabel to
     */
    collectionView<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.UICollectionView, moveItemAt: Foundation.IndexPath, to: Foundation.IndexPath): void;
    /**
     * Returns the titles for the index items to display for the collection view.
     * @paramLabel for
     */
    indexTitles<SectionIdentifierType, ItemIdentifierType>(_for: UIKit.UICollectionView): Swift.String[];
    /**
     * Returns the index path of the item that corresponds to the specified index title in the collection view.
     * @paramLabel _
     * @paramLabel indexPathForIndexTitle
     * @paramLabel at
     */
    collectionView<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.UICollectionView, indexPathForIndexTitle: Swift.String, at: Swift.Int): Foundation.IndexPath;
    /**
     * Returns a string with a description of the diffable data source.
     */
    description<SectionIdentifierType, ItemIdentifierType>(): Swift.String;
    /**
     * Updates the section UI to reflect the state of the data in the specified snapshot, optionally animating the UI changes.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel animatingDifferences
     * @paramLabel completion
     */
    apply<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.NSDiffableDataSourceSectionSnapshot<ItemIdentifierType>, to: SectionIdentifierType, animatingDifferences: Swift.Bool, completion: (param0: void)=> void): void;
    /**
     * Updates the section UI to reflect the state of the data in the specified snapshot, optionally animating the UI changes.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel animatingDifferences
     */
    apply<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.NSDiffableDataSourceSectionSnapshot<ItemIdentifierType>, to: SectionIdentifierType, animatingDifferences: Swift.Bool): void;
    /**
     * Returns a representation of the current state of the data in the specified section of the collection view.
     * @paramLabel for
     */
    snapshot<SectionIdentifierType, ItemIdentifierType>(_for: SectionIdentifierType): UIKit.NSDiffableDataSourceSectionSnapshot<ItemIdentifierType>;
    /**
     * The diffable data source’s handlers for reordering items.
     */
    reorderingHandlers: UIKit.UICollectionViewDiffableDataSource
    /**
     * The diffable data source’s handlers for expanding and collapsing items.
     */
    sectionSnapshotHandlers: UIKit.UICollectionViewDiffableDataSource<ItemIdentifierType>
}