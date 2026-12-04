import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export class NSDiffableDataSourceSnapshot<SectionIdentifierType, ItemIdentifierType>{
    /**
     * Creates an empty snapshot.
     */
    constructor<SectionIdentifierType, ItemIdentifierType>();
    /**
     * The number of items in the snapshot.
     */
    numberOfItems: Swift.Int
    /**
     * The number of sections in the snapshot.
     */
    numberOfSections: Swift.Int
    /**
     * The identifiers of all of the sections in the snapshot.
     */
    sectionIdentifiers: SectionIdentifierType[]
    /**
     * The identifiers of all of the items in the snapshot.
     */
    itemIdentifiers: ItemIdentifierType[]
    /**
     * Identifies the sections reloaded by the changes to the snapshot.
     */
    reloadedSectionIdentifiers: SectionIdentifierType[]
    /**
     * Identifies the items reloaded by the changes to the snapshot.
     */
    reloadedItemIdentifiers: ItemIdentifierType[]
    /**
     * Identifies the items reconfigured by the changes to the snapshot.
     */
    reconfiguredItemIdentifiers: ItemIdentifierType[]
    /**
     * Returns the number of items in the specified section of the snapshot.
     * @paramLabel inSection
     */
    numberOfItems<SectionIdentifierType, ItemIdentifierType>(inSection: SectionIdentifierType): Swift.Int;
    /**
     * Returns the identifiers of all of the items in the specified section of the snapshot.
     * @paramLabel inSection
     */
    itemIdentifiers<SectionIdentifierType, ItemIdentifierType>(inSection: SectionIdentifierType): ItemIdentifierType[];
    /**
     * Returns the identifier of the section containing the specified item in the snapshot.
     * @paramLabel containingItem
     */
    sectionIdentifier<SectionIdentifierType, ItemIdentifierType>(containingItem: ItemIdentifierType): SectionIdentifierType;
    /**
     * Returns the index of the item in the snapshot with the specified identifier.
     * @paramLabel _
     */
    indexOfItem<SectionIdentifierType, ItemIdentifierType>(param1: ItemIdentifierType): Swift.Int;
    /**
     * Returns the index of the section of the snapshot with the specified identifier.
     * @paramLabel _
     */
    indexOfSection<SectionIdentifierType, ItemIdentifierType>(param1: SectionIdentifierType): Swift.Int;
    /**
     * Adds the items with the specified identifiers to the specified section of the snapshot.
     * @paramLabel _
     * @paramLabel toSection
     */
    appendItems<SectionIdentifierType, ItemIdentifierType>(param1: ItemIdentifierType[], toSection: SectionIdentifierType): void;
    /**
     * Inserts the provided items immediately before the item with the specified identifier in the snapshot.
     * @paramLabel _
     * @paramLabel beforeItem
     */
    insertItems<SectionIdentifierType, ItemIdentifierType>(param1: ItemIdentifierType[], beforeItem: ItemIdentifierType): void;
    /**
     * Inserts the provided items immediately before the item with the specified identifier in the snapshot.
     * @paramLabel _
     * @paramLabel afterItem
     */
    insertItems<SectionIdentifierType, ItemIdentifierType>(param1: ItemIdentifierType[], afterItem: ItemIdentifierType): void;
    /**
     * Deletes the items with the specified identifiers from the snapshot.
     * @paramLabel _
     */
    deleteItems<SectionIdentifierType, ItemIdentifierType>(param1: ItemIdentifierType[]): void;
    /**
     * Deletes all of the items from the snapshot.
     */
    deleteAllItems<SectionIdentifierType, ItemIdentifierType>(): void;
    /**
     * Moves the item from its current position in the snapshot to the position immediately before the specified item.
     * @paramLabel _
     * @paramLabel beforeItem
     */
    moveItem<SectionIdentifierType, ItemIdentifierType>(param1: ItemIdentifierType, beforeItem: ItemIdentifierType): void;
    /**
     * Moves the item from its current position in the snapshot to the position immediately before the specified item.
     * @paramLabel _
     * @paramLabel afterItem
     */
    moveItem<SectionIdentifierType, ItemIdentifierType>(param1: ItemIdentifierType, afterItem: ItemIdentifierType): void;
    /**
     * Reloads the data within the specified items in the snapshot.
     * @paramLabel _
     */
    reloadItems<SectionIdentifierType, ItemIdentifierType>(param1: ItemIdentifierType[]): void;
    /**
     * Updates the data for the items you specify in the snapshot, preserving the existing cells for the items.
     * @paramLabel _
     */
    reconfigureItems<SectionIdentifierType, ItemIdentifierType>(param1: ItemIdentifierType[]): void;
    /**
     * Adds the sections with the specified identifiers to the snapshot.
     * @paramLabel _
     */
    appendSections<SectionIdentifierType, ItemIdentifierType>(param1: SectionIdentifierType[]): void;
    /**
     * Inserts the provided sections immediately before the section with the specified identifier in the snapshot.
     * @paramLabel _
     * @paramLabel beforeSection
     */
    insertSections<SectionIdentifierType, ItemIdentifierType>(param1: SectionIdentifierType[], beforeSection: SectionIdentifierType): void;
    /**
     * Inserts the provided sections immediately before the section with the specified identifier in the snapshot.
     * @paramLabel _
     * @paramLabel afterSection
     */
    insertSections<SectionIdentifierType, ItemIdentifierType>(param1: SectionIdentifierType[], afterSection: SectionIdentifierType): void;
    /**
     * Deletes the sections with the specified identifiers from the snapshot.
     * @paramLabel _
     */
    deleteSections<SectionIdentifierType, ItemIdentifierType>(param1: SectionIdentifierType[]): void;
    /**
     * Moves the section from its current position in the snapshot to the position immediately before the specified section.
     * @paramLabel _
     * @paramLabel beforeSection
     */
    moveSection<SectionIdentifierType, ItemIdentifierType>(param1: SectionIdentifierType, beforeSection: SectionIdentifierType): void;
    /**
     * Moves the section from its current position in the snapshot to the position immediately before the specified section.
     * @paramLabel _
     * @paramLabel afterSection
     */
    moveSection<SectionIdentifierType, ItemIdentifierType>(param1: SectionIdentifierType, afterSection: SectionIdentifierType): void;
    /**
     * Reloads the data within the specified sections of the snapshot.
     * @paramLabel _
     */
    reloadSections<SectionIdentifierType, ItemIdentifierType>(param1: SectionIdentifierType[]): void;
}