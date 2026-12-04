import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * The Swift representation of the Objective-C object you use to represent the state of the data in a view at a specific point in time.
 */
export class NSDiffableDataSourceSnapshotReference extends ObjectiveC.NSObject{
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
    sectionIdentifiers: any[]
    /**
     * The identifiers of all of the items in the snapshot.
     */
    itemIdentifiers: any[]
    /**
     * Identifies the sections reloaded by the changes to the snapshot.
     */
    reloadedSectionIdentifiers: any[]
    /**
     * Identifies the items reloaded by the changes to the snapshot.
     */
    reloadedItemIdentifiers: any[]
    /**
     * Identifies the items reconfigured by the changes to the snapshot.
     */
    reconfiguredItemIdentifiers: any[]
    /**
     * Returns the number of items in the specified section of the snapshot.
     * @paramLabel inSection
     */
    numberOfItems(inSection: any): Swift.Int;
    /**
     * Returns the identifiers of all of the items in the specified section of the snapshot.
     * @paramLabel withIdentifier
     */
    itemIdentifiersInSection(withIdentifier: any): any[];
    /**
     * Returns the identifier of the section containing the specified item in the snapshot.
     * @paramLabel forSectionContainingItemIdentifier
     */
    sectionIdentifier(forSectionContainingItemIdentifier: any): any;
    /**
     * Returns the index of the section of the snapshot with the specified identifier.
     * @paramLabel ofItemIdentifier
     */
    index(ofItemIdentifier: any): Swift.Int;
    /**
     * Returns the index of the section of the snapshot with the specified identifier.
     * @paramLabel ofSectionIdentifier
     */
    index(ofSectionIdentifier: any): Swift.Int;
    /**
     * Adds the items with the specified identifiers to the last section of the snapshot.
     * @paramLabel withIdentifiers
     */
    appendItems(withIdentifiers: any[]): void;
    /**
     * Adds the items with the specified identifiers to the last section of the snapshot.
     * @paramLabel withIdentifiers
     * @paramLabel intoSectionWithIdentifier
     */
    appendItems(withIdentifiers: any[], intoSectionWithIdentifier: any): void;
    /**
     * Inserts the provided items immediately before the item with the specified identifier in the snapshot.
     * @paramLabel withIdentifiers
     * @paramLabel beforeItemWithIdentifier
     */
    insertItems(withIdentifiers: any[], beforeItemWithIdentifier: any): void;
    /**
     * Inserts the provided items immediately before the item with the specified identifier in the snapshot.
     * @paramLabel withIdentifiers
     * @paramLabel afterItemWithIdentifier
     */
    insertItems(withIdentifiers: any[], afterItemWithIdentifier: any): void;
    /**
     * Deletes the items with the specified identifiers from the snapshot.
     * @paramLabel withIdentifiers
     */
    deleteItems(withIdentifiers: any[]): void;
    /**
     * Deletes all of the items from the snapshot.
     */
    deleteAllItems(): void;
    /**
     * Moves the item from its current position in the snapshot to the position immediately before the specified item.
     * @paramLabel withIdentifier
     * @paramLabel beforeItemWithIdentifier
     */
    moveItem(withIdentifier: any, beforeItemWithIdentifier: any): void;
    /**
     * Moves the item from its current position in the snapshot to the position immediately before the specified item.
     * @paramLabel withIdentifier
     * @paramLabel afterItemWithIdentifier
     */
    moveItem(withIdentifier: any, afterItemWithIdentifier: any): void;
    /**
     * Reloads the data within the specified items in the snapshot.
     * @paramLabel withIdentifiers
     */
    reloadItems(withIdentifiers: any[]): void;
    /**
     * Updates the data for the items you specify in the snapshot, preserving the existing cells for the items.
     * @paramLabel withIdentifiers
     */
    reconfigureItems(withIdentifiers: any[]): void;
    /**
     * Adds the sections with the specified identifiers to the snapshot.
     * @paramLabel withIdentifiers
     */
    appendSections(withIdentifiers: any[]): void;
    /**
     * Inserts the provided sections immediately before the section with the specified identifier in the snapshot.
     * @paramLabel withIdentifiers
     * @paramLabel beforeSectionWithIdentifier
     */
    insertSections(withIdentifiers: any[], beforeSectionWithIdentifier: any): void;
    /**
     * Inserts the provided sections immediately before the section with the specified identifier in the snapshot.
     * @paramLabel withIdentifiers
     * @paramLabel afterSectionWithIdentifier
     */
    insertSections(withIdentifiers: any[], afterSectionWithIdentifier: any): void;
    /**
     * Deletes the sections with the specified identifiers from the snapshot.
     * @paramLabel withIdentifiers
     */
    deleteSections(withIdentifiers: any[]): void;
    /**
     * Moves the section from its current position in the snapshot to the position immediately before the specified section.
     * @paramLabel withIdentifier
     * @paramLabel beforeSectionWithIdentifier
     */
    moveSection(withIdentifier: any, beforeSectionWithIdentifier: any): void;
    /**
     * Moves the section from its current position in the snapshot to the position immediately before the specified section.
     * @paramLabel withIdentifier
     * @paramLabel afterSectionWithIdentifier
     */
    moveSection(withIdentifier: any, afterSectionWithIdentifier: any): void;
    /**
     * Reloads the data within the specified sections of the snapshot.
     * @paramLabel withIdentifiers
     */
    reloadSections(withIdentifiers: any[]): void;
    constructor();
}