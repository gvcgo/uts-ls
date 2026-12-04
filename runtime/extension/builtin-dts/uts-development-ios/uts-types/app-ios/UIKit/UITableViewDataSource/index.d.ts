import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * The methods that an object adopts to manage data and provide cells for a table view.
 */
export interface UITableViewDataSource<UITableViewDataSource> extends NSObjectProtocol{
    /**
     * Asks the data source to return the index of the section having the given title and section title index.
     * @paramLabel _
     * @paramLabel numberOfRowsInSection
     */
    tableView<UITableViewDataSource>(param1: UIKit.UITableView, numberOfRowsInSection: Swift.Int): Swift.Int;
    /**
     * Asks the data source to return the index of the section having the given title and section title index.
     * @paramLabel _
     * @paramLabel cellForRowAt
     */
    tableView<UITableViewDataSource>(param1: UIKit.UITableView, cellForRowAt: Foundation.IndexPath): UIKit.UITableViewCell;
    /**
     * Asks the data source to return the number of sections in the table view.
     * @paramLabel in
     */
    numberOfSections<UITableViewDataSource>(_in: UIKit.UITableView): Swift.Int;
    /**
     * Asks the data source to return the index of the section having the given title and section title index.
     * @paramLabel _
     * @paramLabel titleForHeaderInSection
     */
    tableView<UITableViewDataSource>(param1: UIKit.UITableView, titleForHeaderInSection: Swift.Int): Swift.String;
    /**
     * Asks the data source to return the index of the section having the given title and section title index.
     * @paramLabel _
     * @paramLabel titleForFooterInSection
     */
    tableView<UITableViewDataSource>(param1: UIKit.UITableView, titleForFooterInSection: Swift.Int): Swift.String;
    /**
     * Asks the data source to return the index of the section having the given title and section title index.
     * @paramLabel _
     * @paramLabel canEditRowAt
     */
    tableView<UITableViewDataSource>(param1: UIKit.UITableView, canEditRowAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Asks the data source to return the index of the section having the given title and section title index.
     * @paramLabel _
     * @paramLabel canMoveRowAt
     */
    tableView<UITableViewDataSource>(param1: UIKit.UITableView, canMoveRowAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Asks the data source to return the titles for the sections of a table view.
     * @paramLabel for
     */
    sectionIndexTitles<UITableViewDataSource>(_for: UIKit.UITableView): Swift.String[];
    /**
     * Asks the data source to return the index of the section having the given title and section title index.
     * @paramLabel _
     * @paramLabel sectionForSectionIndexTitle
     * @paramLabel at
     */
    tableView<UITableViewDataSource>(param1: UIKit.UITableView, sectionForSectionIndexTitle: Swift.String, at: Swift.Int): Swift.Int;
    /**
     * Asks the data source to return the index of the section having the given title and section title index.
     * @paramLabel _
     * @paramLabel commit
     * @paramLabel forRowAt
     */
    tableView<UITableViewDataSource>(param1: UIKit.UITableView, commit: UIKit.UITableViewCell.EditingStyle, forRowAt: Foundation.IndexPath): void;
    /**
     * Asks the data source to return the index of the section having the given title and section title index.
     * @paramLabel _
     * @paramLabel moveRowAt
     * @paramLabel to
     */
    tableView<UITableViewDataSource>(param1: UIKit.UITableView, moveRowAt: Foundation.IndexPath, to: Foundation.IndexPath): void;
}