import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export class NSDiffableDataSourceSectionTransaction<SectionIdentifierType, ItemIdentifierType>{
    /**
     * The identifier of the section for the transaction.
     */
    sectionIdentifier: SectionIdentifierType
    /**
     * The section snapshot before the transaction occured.
     */
    initialSnapshot: UIKit.NSDiffableDataSourceSectionSnapshot<ItemIdentifierType>
    /**
     * The section snapshot after the transaction occured.
     */
    finalSnapshot: UIKit.NSDiffableDataSourceSectionSnapshot<ItemIdentifierType>
    /**
     * A collection of insertions and removals that describe the difference between initial and final section snapshots.
     */
    difference: Swift.CollectionDifference<ItemIdentifierType>
}