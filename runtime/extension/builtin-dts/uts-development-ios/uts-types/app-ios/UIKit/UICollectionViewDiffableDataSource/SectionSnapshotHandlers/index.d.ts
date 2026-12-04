import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

export namespace UICollectionViewDiffableDataSource{
    export class SectionSnapshotHandlers<SectionIdentifierType, ItemIdentifierType, ItemIdentifierType>{
        /**
         * The handler that determines whether a particular item is expandable.
         */
        shouldExpandItem: (param0: (ItemIdentifierType))=> Swift.Bool
        /**
         * The handler that prepares the diffable data source for expanding an item.
         */
        willExpandItem: (param0: (ItemIdentifierType))=> void
        /**
         * The handler that determines whether a particular item is collapsable.
         */
        shouldCollapseItem: (param0: (ItemIdentifierType))=> Swift.Bool
        /**
         * The handler that prepares the diffable data source for collapsing an item.
         */
        willCollapseItem: (param0: (ItemIdentifierType))=> void
        /**
         * The handler that provides the section snapshot for expanding the parent item.
         */
        snapshotForExpandingParent: (param0: [ItemIdentifierType, UIKit.NSDiffableDataSourceSectionSnapshot<ItemIdentifierType>])=> UIKit.NSDiffableDataSourceSectionSnapshot<ItemIdentifierType>
        /**
         * Creates a section snapshot handlers structure.
         */
        constructor<SectionIdentifierType, ItemIdentifierType, ItemIdentifierType>();
    }
}