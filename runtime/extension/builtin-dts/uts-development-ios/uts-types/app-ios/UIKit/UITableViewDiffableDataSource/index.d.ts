import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

export class UITableViewDiffableDataSource<SectionIdentifierType, ItemIdentifierType> extends ObjectiveC.NSObject{
    /**
     * Creates a diffable data source with the specified cell provider, and connects it to the specified table view.
     * @paramLabel tableView
     * @paramLabel cellProvider
     */
    constructor<SectionIdentifierType, ItemIdentifierType>(tableView: UIKit.UITableView, cellProvider: (param0: [UIKit.UITableView, Foundation.IndexPath, ItemIdentifierType])=> UIKit.UITableViewCell);
    /**
     * Updates the UI to reflect the state of the data in the snapshot, optionally animating the UI changes and executing a completion handler. 
     * @paramLabel _
     * @paramLabel animatingDifferences
     * @paramLabel completion
     */
    apply<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.NSDiffableDataSourceSnapshot<SectionIdentifierType, ItemIdentifierType>, animatingDifferences: Swift.Bool, completion: (param0: void)=> void): void;
    /**
     * Updates the UI to reflect the state of the data in the snapshot, optionally animating the UI changes and executing a completion handler. 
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
     * Returns a representation of the current state of the data in the table view. 
     */
    snapshot<SectionIdentifierType, ItemIdentifierType>(): UIKit.NSDiffableDataSourceSnapshot<SectionIdentifierType, ItemIdentifierType>;
    /**
     * Returns an identifier for the section at the index you specify in the table view.
     * @paramLabel for
     */
    sectionIdentifier<SectionIdentifierType, ItemIdentifierType>(_for: Swift.Int): SectionIdentifierType;
    /**
     * Returns an index for the section with the identifier you specify in the table view.
     * @paramLabel for
     */
    index<SectionIdentifierType, ItemIdentifierType>(_for: SectionIdentifierType): Swift.Int;
    /**
     * Returns an identifier for the item at the specified index path in the table view.
     * @paramLabel for
     */
    itemIdentifier<SectionIdentifierType, ItemIdentifierType>(_for: Foundation.IndexPath): ItemIdentifierType;
    /**
     * Returns an index path for the item with the specified identifier in the table view.
     * @paramLabel for
     */
    indexPath<SectionIdentifierType, ItemIdentifierType>(_for: ItemIdentifierType): Foundation.IndexPath;
    /**
     * The default type of animation to use when inserting or deleting rows.
     */
    defaultRowAnimation: UIKit.UITableView.RowAnimation
    /**
     * Returns the number of sections in the table view.
     * @paramLabel in
     */
    numberOfSections<SectionIdentifierType, ItemIdentifierType>(_in: UIKit.UITableView): Swift.Int;
    /**
     * Returns the index of the section having the specified title and section title index.
     * @paramLabel _
     * @paramLabel numberOfRowsInSection
     */
    tableView<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.UITableView, numberOfRowsInSection: Swift.Int): Swift.Int;
    /**
     * Returns the index of the section having the specified title and section title index.
     * @paramLabel _
     * @paramLabel cellForRowAt
     */
    tableView<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.UITableView, cellForRowAt: Foundation.IndexPath): UIKit.UITableViewCell;
    /**
     * Returns the index of the section having the specified title and section title index.
     * @paramLabel _
     * @paramLabel titleForHeaderInSection
     */
    tableView<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.UITableView, titleForHeaderInSection: Swift.Int): Swift.String;
    /**
     * Returns the index of the section having the specified title and section title index.
     * @paramLabel _
     * @paramLabel titleForFooterInSection
     */
    tableView<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.UITableView, titleForFooterInSection: Swift.Int): Swift.String;
    /**
     * Returns the index of the section having the specified title and section title index.
     * @paramLabel _
     * @paramLabel canEditRowAt
     */
    tableView<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.UITableView, canEditRowAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Returns the index of the section having the specified title and section title index.
     * @paramLabel _
     * @paramLabel commit
     * @paramLabel forRowAt
     */
    tableView<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.UITableView, commit: UIKit.UITableViewCell.EditingStyle, forRowAt: Foundation.IndexPath): void;
    /**
     * Returns the index of the section having the specified title and section title index.
     * @paramLabel _
     * @paramLabel canMoveRowAt
     */
    tableView<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.UITableView, canMoveRowAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Returns the index of the section having the specified title and section title index.
     * @paramLabel _
     * @paramLabel moveRowAt
     * @paramLabel to
     */
    tableView<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.UITableView, moveRowAt: Foundation.IndexPath, to: Foundation.IndexPath): void;
    /**
     * Returns the titles for the sections of a table view.
     * @paramLabel for
     */
    sectionIndexTitles<SectionIdentifierType, ItemIdentifierType>(_for: UIKit.UITableView): Swift.String[];
    /**
     * Returns the index of the section having the specified title and section title index.
     * @paramLabel _
     * @paramLabel sectionForSectionIndexTitle
     * @paramLabel at
     */
    tableView<SectionIdentifierType, ItemIdentifierType>(param1: UIKit.UITableView, sectionForSectionIndexTitle: Swift.String, at: Swift.Int): Swift.Int;
    /**
     * Returns a string with a description of the diffable data source.
     */
    description<SectionIdentifierType, ItemIdentifierType>(): Swift.String;
}