import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export class NSDiffableDataSourceTransaction<SectionIdentifierType, ItemIdentifierType>{
    /**
     * The snapshot before the transaction occured.
     */
    initialSnapshot: UIKit.NSDiffableDataSourceSnapshot<SectionIdentifierType, ItemIdentifierType>
    /**
     * The snapshot after the transaction occured.
     */
    finalSnapshot: UIKit.NSDiffableDataSourceSnapshot<SectionIdentifierType, ItemIdentifierType>
    /**
     * A collection of insertions and removals that describe the difference between initial and final snapshots.
     */
    difference: Swift.CollectionDifference<ItemIdentifierType>
    /**
     * An array of section transactions for the transaction.
     */
    sectionTransactions: UIKit.NSDiffableDataSourceSectionTransaction<SectionIdentifierType, ItemIdentifierType>[]
}