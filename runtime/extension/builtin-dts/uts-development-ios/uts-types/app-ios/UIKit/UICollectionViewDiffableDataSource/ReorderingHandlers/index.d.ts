import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

export namespace UICollectionViewDiffableDataSource{
    /**
     * Handlers for reordering items.
     */
    export class ReorderingHandlers<SectionIdentifierType, ItemIdentifierType>{
        /**
         * The handler that determines whether you can reorder a particular item.
         */
        canReorderItem: (param0: (ItemIdentifierType))=> Swift.Bool
        /**
         * The handler that prepares the diffable data source for reordering its items.
         */
        willReorder: (param0: (UIKit.NSDiffableDataSourceTransaction<SectionIdentifierType, ItemIdentifierType>))=> void
        /**
         * The handler that processes a reordering transaction.
         */
        didReorder: (param0: (UIKit.NSDiffableDataSourceTransaction<SectionIdentifierType, ItemIdentifierType>))=> void
        /**
         * Creates a reordering handlers structure.
         */
        constructor<SectionIdentifierType, ItemIdentifierType>();
    }
}