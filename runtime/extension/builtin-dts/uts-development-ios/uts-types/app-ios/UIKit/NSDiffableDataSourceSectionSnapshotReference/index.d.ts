import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The Swift representation of the Objective-C object you use to represent the state of the data in a layout section at a specific point in time.
 */
export class NSDiffableDataSourceSectionSnapshotReference extends ObjectiveC.NSObject{
    /**
     * Creates an empty section snapshot.
     */
    constructor();
    /**
     * Adds the specified items as child items of the specified parent item in the section snapshot.
     * @paramLabel _
     */
    appendItems(param1: any[]): void;
    /**
     * Adds the specified items as child items of the specified parent item in the section snapshot.
     * @paramLabel _
     * @paramLabel intoParentItem
     */
    appendItems(param1: any[], intoParentItem: any): void;
    /**
     * Inserts the provided items immediately before the item with the specified identifier in the section snapshot.
     * @paramLabel _
     * @paramLabel beforeItem
     */
    insertItems(param1: any[], beforeItem: any): void;
    /**
     * Inserts the provided items immediately before the item with the specified identifier in the section snapshot.
     * @paramLabel _
     * @paramLabel afterItem
     */
    insertItems(param1: any[], afterItem: any): void;
    /**
     * Deletes the items with the specified identifiers, and any of their child items, from the section snapshot.
     * @paramLabel _
     */
    deleteItems(param1: any[]): void;
    /**
     * Deletes all of the items from the section snapshot. 
     */
    deleteAllItems(): void;
    /**
     * Expands the specified items in the section snapshot.
     * @paramLabel _
     */
    expandItems(param1: any[]): void;
    /**
     * Collapses the specified items in the section snapshot.
     * @paramLabel _
     */
    collapseItems(param1: any[]): void;
    /**
     * Replaces all child items of the specified parent item with the provided section snapshot.
     * @paramLabel ofParentItem
     * @paramLabel with
     */
    replaceChildren(ofParentItem: any, _with: UIKit.NSDiffableDataSourceSectionSnapshotReference): void;
    /**
     * Inserts the provided section snapshot immediately before the item with the specified identifier in the section snapshot.
     * @paramLabel _
     * @paramLabel beforeItem
     */
    insert(param1: UIKit.NSDiffableDataSourceSectionSnapshotReference, beforeItem: any): void;
    /**
     * Inserts the provided section snapshot immediately before the item with the specified identifier in the section snapshot.
     * @paramLabel _
     * @paramLabel afterItem
     */
    insert(param1: UIKit.NSDiffableDataSourceSectionSnapshotReference, afterItem: any): any;
    /**
     * Indicates whether the item with the specified identifier is in an expanded state.
     * @paramLabel _
     */
    isExpanded(param1: any): Swift.Bool;
    /**
     * Indicates whether the specified item is currently visible onscreen.
     * @paramLabel _
     */
    isVisible(param1: any): Swift.Bool;
    /**
     * Indicates whether the section snapshot contains the specified item.
     * @paramLabel _
     */
    containsItem(param1: any): Swift.Bool;
    /**
     * Finds the hierarchical level of the specified item in the section snapshot. 
     * @paramLabel ofItem
     */
    level(ofItem: any): Swift.Int;
    /**
     * Finds the index of the specified item in the section snapshot.
     * @paramLabel ofItem
     */
    index(ofItem: any): Swift.Int;
    /**
     * The identifiers of all expanded items in the section snapshot.
     */
    expandedItems(): any[];
    /**
     * Finds the parent item of the specified item in the section snapshot. 
     * @paramLabel ofChildItem
     */
    parent(ofChildItem: any): any;
    /**
     * Creates a section snapshot containing the child items of the specified parent item, including the parent item.
     * @paramLabel _
     */
    ofParentItem(param1: any): UIKit.NSDiffableDataSourceSectionSnapshotReference;
    /**
     * Creates a section snapshot containing the child items of the specified parent item, including the parent item.
     * @paramLabel _
     * @paramLabel includingParentItem
     */
    ofParentItem(param1: any, includingParentItem: Swift.Bool): UIKit.NSDiffableDataSourceSectionSnapshotReference;
    /**
     * The identifiers of all items in the section snapshot.
     */
    items: any[]
    /**
     * The identifiers of the items at the top level of the section snapshot’s hierarchy.
     */
    rootItems: any[]
    /**
     * The identifiers of the currently visible items in the section snapshot.
     */
    visibleItems: any[]
    /**
     * Returns a string with an ASCII representation of the section snapshot.
     */
    visualDescription(): Swift.String;
}