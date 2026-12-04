import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export class NSDiffableDataSourceSectionSnapshot<ItemIdentifierType>{
    /**
     * Creates a copy of the provided section snapshot.
     */
    constructor<ItemIdentifierType>();
    /**
     * Creates a copy of the provided section snapshot.
     * @paramLabel _
     */
    constructor<ItemIdentifierType>(param1: UIKit.NSDiffableDataSourceSectionSnapshot<ItemIdentifierType>);
    /**
     * Adds the specified items as child items of the specified parent item in the section snapshot.
     * @paramLabel _
     * @paramLabel to
     */
    append<ItemIdentifierType>(param1: ItemIdentifierType[], to: ItemIdentifierType): void;
    /**
     * Inserts the provided section snapshot immediately before the item with the specified identifier in the section snapshot.
     * @paramLabel _
     * @paramLabel before
     */
    insert<ItemIdentifierType>(param1: ItemIdentifierType[], before: ItemIdentifierType): void;
    /**
     * Inserts the provided section snapshot immediately before the item with the specified identifier in the section snapshot.
     * @paramLabel _
     * @paramLabel after
     */
    insert<ItemIdentifierType>(param1: ItemIdentifierType[], after: ItemIdentifierType): void;
    /**
     * Deletes the items with the specified identifiers, and any of their child items, from the section snapshot.
     * @paramLabel _
     */
    delete<ItemIdentifierType>(param1: ItemIdentifierType[]): void;
    /**
     * Deletes all of the items from the section snapshot.
     */
    deleteAll<ItemIdentifierType>(): void;
    /**
     * Expands the specified items in the section snapshot.
     * @paramLabel _
     */
    expand<ItemIdentifierType>(param1: ItemIdentifierType[]): void;
    /**
     * Collapses the specified items in the section snapshot.
     * @paramLabel _
     */
    collapse<ItemIdentifierType>(param1: ItemIdentifierType[]): void;
    /**
     * Replaces all child items of the specified parent item with the provided section snapshot.
     * @paramLabel childrenOf
     * @paramLabel using
     */
    replace<ItemIdentifierType>(childrenOf: ItemIdentifierType, using: UIKit.NSDiffableDataSourceSectionSnapshot<ItemIdentifierType>): void;
    /**
     * Inserts the provided section snapshot immediately before the item with the specified identifier in the section snapshot.
     * @paramLabel _
     * @paramLabel before
     */
    insert<ItemIdentifierType>(param1: UIKit.NSDiffableDataSourceSectionSnapshot<ItemIdentifierType>, before: (ItemIdentifierType)): void;
    /**
     * Inserts the provided section snapshot immediately before the item with the specified identifier in the section snapshot.
     * @paramLabel _
     * @paramLabel after
     */
    insert<ItemIdentifierType>(param1: UIKit.NSDiffableDataSourceSectionSnapshot<ItemIdentifierType>, after: (ItemIdentifierType)): void;
    /**
     * Indicates whether the item with the specified identifier is in an expanded state.
     * @paramLabel _
     */
    isExpanded<ItemIdentifierType>(param1: ItemIdentifierType): Swift.Bool;
    /**
     * Indicates whether the specified item is currently visible onscreen.
     * @paramLabel _
     */
    isVisible<ItemIdentifierType>(param1: ItemIdentifierType): Swift.Bool;
    /**
     * Indicates whether the section snapshot contains the specified item.
     * @paramLabel _
     */
    contains<ItemIdentifierType>(param1: ItemIdentifierType): Swift.Bool;
    /**
     * Finds the hierarchical level of the specified item in the section snapshot. 
     * @paramLabel of
     */
    level<ItemIdentifierType>(of: ItemIdentifierType): Swift.Int;
    /**
     * Finds the index of the specified item in the section snapshot.
     * @paramLabel of
     */
    index<ItemIdentifierType>(of: ItemIdentifierType): Swift.Int;
    /**
     * Finds the parent item of the specified item in the section snapshot. 
     * @paramLabel of
     */
    parent<ItemIdentifierType>(of: ItemIdentifierType): ItemIdentifierType;
    /**
     * Creates a section snapshot that contains the child items of the specified parent item, optionally including the parent item.
     * @paramLabel of
     * @paramLabel includingParent
     */
    snapshot<ItemIdentifierType>(of: ItemIdentifierType, includingParent: Swift.Bool): UIKit.NSDiffableDataSourceSectionSnapshot<ItemIdentifierType>;
    /**
     * The identifiers of all items in the section snapshot.
     */
    items: ItemIdentifierType[]
    /**
     * The identifiers of the items at the top level of the section snapshot’s hierarchy.
     */
    rootItems: ItemIdentifierType[]
    /**
     * The identifiers of the currently visible items in the section snapshot.
     */
    visibleItems: ItemIdentifierType[]
    /**
     * Returns a string with an ASCII representation of the section snapshot.
     */
    visualDescription<ItemIdentifierType>(): Swift.String;
}